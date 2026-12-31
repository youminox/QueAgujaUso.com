"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AMAZON_REGION_EVENT,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { formatAmazonFetchedAt } from "@/lib/amazon-creators-client";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatRecommendedProduct {
  id?: string;
  asin?: string | null;
  badge?: string;
  title: string;
  subtitle?: string;
  url: string;
  store?: string;
  image_url?: string | null;
  live?: boolean;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean | null;
  is_out_of_stock?: boolean;
  fetched_at?: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Cuéntame qué tela, hilo y máquina de coser vas a usar (o qué fallo te está dando la costura) y te digo al instante qué aguja, calibre y ajuste necesitas.";

const INITIAL_SUGGESTIONS = [
  "¿Qué aguja uso para coser licra sin que salte puntadas?",
  "¿Qué aguja necesito para hacer el bajo de un vaquero grueso?",
  "¿Diferencia entre aguja Jersey SUK y Stretch 75/11?",
];

function ChatProductCard({
  product,
  region,
  onProductClick,
}: {
  product: ChatRecommendedProduct;
  region: AmazonStoreRegion;
  onProductClick: (prod: ChatRecommendedProduct) => void;
}) {
  const [imgErr, setImgErr] = useState(false);
  const showLiveESPrice =
    region === "ES" && Boolean(product.live) && Boolean(product.price_display);
  const showPhoto = Boolean(product.image_url) && !imgErr;
  const storeLabel =
    product.store || (region === "ES" ? "Amazon.es" : "Amazon.com");

  return (
    <div className="rounded-xl border border-[#c89648]/35 bg-[#0d121c] p-2.5 text-slate-100">
      <div className="flex items-start gap-2.5">
        {showPhoto && product.image_url && (
          <a
            href={product.url}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            onClick={() => onProductClick(product)}
            className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-white/15 bg-white p-1 flex items-center justify-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.image_url}
              alt={product.title}
              loading="lazy"
              onError={() => setImgErr(true)}
              className="h-full w-full object-contain"
            />
          </a>
        )}
        <div className="min-w-0 flex-1">
          {product.badge && (
            <span className="inline-block rounded-full bg-[#c89648]/20 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#f4e2bc]">
              {product.badge}
            </span>
          )}
          <p className="mt-1 line-clamp-2 font-display text-[11px] font-bold leading-snug text-white">
            {product.title}
          </p>

          {/* Strict Hybrid Mode: EUR price/discount/stock ONLY in ES + live + price_display */}
          {showLiveESPrice && (
            <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
              <span className="font-display text-xs font-extrabold text-[#f4e2bc]">
                {product.price_display}
              </span>
              {product.list_price_display &&
                product.list_price_display !== product.price_display && (
                  <span className="font-mono text-[9px] text-slate-400 line-through">
                    {product.list_price_display}
                  </span>
                )}
              {typeof product.savings_percentage === "number" &&
                product.savings_percentage > 0 && (
                  <span className="rounded bg-emerald-600 px-1 py-0.5 font-mono text-[9px] font-bold text-white">
                    -{product.savings_percentage}%
                  </span>
                )}
              {product.in_stock && !product.is_out_of_stock && (
                <span className="font-mono text-[9px] font-semibold text-emerald-300">
                  ✓ En stock
                </span>
              )}
              {product.is_out_of_stock && (
                <span className="font-mono text-[9px] font-semibold text-amber-300">
                  Sin stock
                </span>
              )}
            </div>
          )}

          <a
            href={product.url}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            onClick={() => onProductClick(product)}
            className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#c89648] px-2.5 py-1 font-display text-[10px] font-extrabold text-[#0d121c] hover:bg-[#dfb36b]"
          >
            <span>Ver en {storeLabel}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}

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
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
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
    const onRegionChange = (ev: Event) => {
      const custom = ev as CustomEvent<{ region?: AmazonStoreRegion }>;
      if (custom?.detail?.region === "ES" || custom?.detail?.region === "US") {
        setRegion(custom.detail.region);
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    window.addEventListener(AMAZON_REGION_EVENT, onRegionChange);
    return () => {
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
      window.removeEventListener(AMAZON_REGION_EVENT, onRegionChange);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function trackProductClick(prod: ChatRecommendedProduct) {
    try {
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          action: "track_click",
          session_id: sessionId,
          visitor_id: visitorId,
          article_slug: prod.asin || prod.id || "chat-product",
          article_title: prod.title,
          category: "chat-product",
          target_url: prod.url,
          page_url: window.location.href,
        }),
      }).catch(() => {});
    } catch {
      // never block link click
    }
  }

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const currentRegion = detectUserAmazonRegion();
    setRegion(currentRegion);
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
          region: currentRegion,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        const recProducts = Array.isArray(data.recommended_products)
          ? (data.recommended_products as ChatRecommendedProduct[])
          : [];
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            recommended_products: recProducts,
          },
        ]);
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
        <div className="flex h-[540px] w-[370px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0d121c] text-white shadow-2xl">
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
            {messages.map((m, i) => {
              const liveFetched =
                region === "ES" && m.recommended_products
                  ? formatAmazonFetchedAt(
                      m.recommended_products.find((p) => p.live && p.price_display && p.fetched_at)
                        ?.fetched_at
                    )
                  : null;

              return (
                <div
                  key={i}
                  className={`rounded-xl px-3.5 py-2.5 ${
                    m.role === "user"
                      ? "ml-8 bg-[#b84a39] text-white"
                      : "mr-4 border border-white/10 bg-[#151d2c] text-slate-100"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{m.content}</p>

                  {m.role === "assistant" &&
                    m.recommended_products &&
                    m.recommended_products.length > 0 && (
                      <div className="mt-3 space-y-2 border-t border-white/10 pt-2.5">
                        <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#f4e2bc]">
                          Productos recomendados ({region === "ES" ? "Amazon.es" : "Amazon.com"})
                        </p>
                        {m.recommended_products.slice(0, 3).map((prod, pi) => (
                          <ChatProductCard
                            key={`${prod.id || prod.asin || prod.title}-${pi}`}
                            product={prod}
                            region={region}
                            onProductClick={trackProductClick}
                          />
                        ))}
                        {liveFetched && (
                          <p className="font-mono text-[9px] text-slate-400">
                            Precios Amazon.es actualizados el {liveFetched} (hora de España), sujetos a cambios.
                          </p>
                        )}
                      </div>
                    )}
                </div>
              );
            })}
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
