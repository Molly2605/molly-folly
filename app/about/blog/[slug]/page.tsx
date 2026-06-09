import { notFound } from 'next/navigation';

/* Tipado */
type Post = {
  title: string;
  content: string;
};

/* Data */
const posts: Record<string, Post> = {
  'diseno-a-frontend': {
    title: 'De diseño a frontend',
    content: `
Empecé en el diseño sin imaginar que terminaría programando.
Con el tiempo descubrí que el frontend es otra forma de diseñar,
pero con lógica y estructura.
    `,
  },
  'proceso-ux-ui': {
    title: 'Mi proceso UX/UI',
    content: `
Siempre empiezo entendiendo el problema antes de pensar en la interfaz.
El diseño no es lo primero, es una consecuencia.
    `,
  },
};

/* Página dinámica */
export default function PostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = posts[params.slug];

  if (!post) {
    return notFound();
  }

  return (
    <div
      style={{
        padding: '120px 2rem',
        maxWidth: '800px',
        margin: '0 auto',
      }}
    >
      <h1
        style={{
          fontSize: '3rem',
          marginBottom: '2rem',
        }}
      >
        {post.title}
      </h1>

      <p
        style={{
          fontSize: '1.1rem',
          lineHeight: '1.8',
          color: '#404040',
          whiteSpace: 'pre-line',
        }}
      >
        {post.content}
      </p>
    </div>
  );
}