import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  message?: unknown;
};

const htmlEntities: Record<string, string> = {
  '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;',
};

const escapeHtml = (value: string) => value.replace(/[&<>'"]/g, (character) => htmlEntities[character] ?? character);

export async function POST(req: Request) {
  try {
    const { name, email, company, message } = await req.json() as ContactPayload;

    if (
      typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string' ||
      name.trim().length < 2 || message.trim().length < 20 || !/^\S+@\S+\.\S+$/.test(email)
    ) {
      return NextResponse.json({ success: false, message: 'Datos inválidos' }, { status: 400 });
    }

    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safeCompany = typeof company === 'string' ? escapeHtml(company.trim()) : '';
    const safeMessage = escapeHtml(message.trim()).replace(/\n/g, '<br>');

    const { error } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: "aresrick49@gmail.com",
      replyTo: email.trim(),
      subject: `Nuevo mensaje de ${safeName}`,
      html: `
        <h2>Nuevo mensaje desde tu portfolio</h2>

        <p><strong>Nombre:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Empresa:</strong> ${safeCompany || "No especificada"}</p>

        <hr />

        <p>${safeMessage}</p>
      `,
    });

    if (error) {
      console.error(error);
      return NextResponse.json({ success: false }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}
