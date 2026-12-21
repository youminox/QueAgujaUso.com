"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "¡Hola! Cuéntame qué tela, hilo y máquina de coser vas a usar (o qué fallo te está dando la costura) y te digo al instante qué aguja, calibre y ajuste necesitas.";

const INITIAL_SUGGESTIONS = [
  "¿Qué aguja uso para coser licra sin que salte puntadas?",
  "¿Qué aguja necesito para hacer el bajo de un vaquero grueso?",
  "¿Diferencia entre aguja Jersey SUK y Stretch 75/11?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("qau-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("qau_visitor_id");
      if (!vid) {
        vid = `qau-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("qau_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage limits
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder ahora mismo. Prueba de nuevo en unos segundos o usa nuestro Selector Interactivo de Agujas.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error de conexión temporal. Puedes usar el Selector Interactivo arriba para confirmar tu aguja y calibre exacto.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[510px] w-[350px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0d121c] text-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#151d2c] px-4 py-3">
            <div>
              <p className="font-display text-sm font-extrabold text-white">
                Asistente Técnico de Costura
              </p>
              <p className="font-mono text-[10px] text-[#f4e2bc]">
                QueAgujaUso.com · Agujas, Telas y Máquinas
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-1 text-xs text-slate-300 hover:bg-white/10 hover:text-white"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-xs leading-relaxed">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`rounded-xl px-3.5 py-2.5 ${
                  m.role === "user"
                    ? "ml-8 bg-[#b84a39] text-white"
                    : "mr-6 border border-white/10 bg-[#151d2c] text-slate-100"
                }`}
              >
                <p className="whitespace-pre-wrap">{m.content}</p>
              </div>
            ))}
            {loading && (
              <div className="mr-8 rounded-xl border border-white/10 bg-[#151d2c] px-3.5 py-2 text-slate-400">
                Consultando tabla de agujas y tensiones...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="border-t border-white/10 bg-[#111827] px-3 py-2">
            <div className="flex flex-wrap gap-1.5">
              {suggestions.slice(0, 2).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#c89648]/40 bg-[#c89648]/10 px-2.5 py-1 text-[10px] text-[#f4e2bc] hover:bg-[#c89648]/20"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-white/10 bg-[#0d121c] p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: lycra + Singer Heavy Duty..."
              className="flex-1 rounded-xl border border-white/15 bg-[#151d2c] px-3 py-2 text-xs text-white placeholder:text-slate-400 focus:border-[#c89648] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#c89648] px-3.5 py-2 font-display text-xs font-extrabold text-[#0d121c] disabled:opacity-50"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full border border-[#c89648]/50 bg-[#0d121c] px-4 py-3 font-display text-xs font-extrabold text-white shadow-xl transition-transform hover:-translate-y-0.5"
          aria-label="Abrir chat de ayuda técnica de costura"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#b84a39] text-xs">
            🪡
          </span>
          <span>¿Duda de aguja? Pregunta</span>
        </button>
      )}
    </div>
  );
}
