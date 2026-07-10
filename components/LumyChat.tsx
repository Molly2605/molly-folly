"use client";

import { useEffect, useState } from "react";
import { createChat } from "@n8n/chat";

export default function LumyChat() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const chat = createChat({
      webhookUrl:
        "https://milagros-lasschar.app.n8n.cloud/webhook/3a63f83d-fe35-47e7-8848-123a070c9b28/chat",

      target: "#n8n-chat",
      mode: "window",

      showWelcomeScreen: false,
      loadPreviousSession: false,

      initialMessages: ["Hola 👋 soy Lumy", "¿En qué te ayudo?"],

            i18n: {
        en: {
          title: "",
          subtitle: "",
          footer: "",
          getStarted: "",
          inputPlaceholder: "",
          closeButtonTooltip: "",
        },
      },

      webhookConfig: {
        method: "POST",
        headers: {},
      },
    });

    // 👇 detecta apertura/cierre del chat
    const interval = setInterval(() => {
      const el = document.querySelector("#n8n-chat");
      if (!el) return;

      const isOpen =
        el.classList.contains("open") ||
        el.getAttribute("data-open") === "true";

      setOpen(isOpen);
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* 💬 BURBUJA */}
      {!open && (
        <div className="lumy-bubble">
          Preguntale a Lumy ✨
        </div>
      )}

      {/* 🤖 CHAT */}
      <div
        id="n8n-chat"
        style={{
          position: "fixed",
          bottom: 20,
          right: 20,
          zIndex: 99999,
        }}
      />
    </>
  );
}