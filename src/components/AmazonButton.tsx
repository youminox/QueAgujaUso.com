"use client";

import { useEffect, useState } from "react";
import {
  AMAZON_REGION_EVENT,
  buildAmazonUrl,
  detectUserAmazonRegion,
  saveUserAmazonRegion,
  type AmazonLinkSpec,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps {
  spec: AmazonLinkSpec;
  label?: string;
  variant?: "primary" | "dark" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  showRegionToggle?: boolean;
  liveUrl?: string | null;
  livePriceDisplay?: string | null;
  regionOverride?: AmazonStoreRegion;
  onRegionChange?: (region: AmazonStoreRegion) => void;
}

export default function AmazonButton({
  spec,
  label = "Ver precio en Amazon",
  variant = "primary",
  size = "md",
  className = "",
  showRegionToggle = false,
  liveUrl = null,
  livePriceDisplay = null,
  regionOverride,
  onRegionChange,
}: AmazonButtonProps) {
  const [internalRegion, setInternalRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    setInternalRegion(detectUserAmazonRegion());
    const handleRegionEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ region?: AmazonStoreRegion }>;
      if (custom?.detail?.region === "ES" || custom?.detail?.region === "US") {
        setInternalRegion(custom.detail.region);
      }
    };
    window.addEventListener(AMAZON_REGION_EVENT, handleRegionEvent);
    return () => window.removeEventListener(AMAZON_REGION_EVENT, handleRegionEvent);
  }, []);

  const region = regionOverride || internalRegion;
  const href =
    region === "ES" && liveUrl ? liveUrl : buildAmazonUrl(spec, region);
  const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";
  const showLivePrice = region === "ES" && Boolean(livePriceDisplay);

  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl font-display font-bold transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0";
  const sizes = {
    sm: "px-3.5 py-2 text-xs",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3.5 text-base",
  }[size];
  const variants = {
    primary: "bg-[#c89648] text-[#0d121c] hover:bg-[#dfb36b] shadow-md shadow-[#c89648]/20",
    dark: "bg-[#0d121c] text-white hover:bg-[#1e293b]",
    outline:
      "border border-slate-300 bg-white text-slate-900 hover:border-[#c89648] hover:bg-amber-50/40",
  }[variant];

  const toggleRegion = () => {
    const next: AmazonStoreRegion = region === "ES" ? "US" : "ES";
    setInternalRegion(next);
    saveUserAmazonRegion(next);
    onRegionChange?.(next);
  };

  return (
    <div className={`inline-flex flex-wrap items-center gap-2 ${className}`}>
      <a
        href={href}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        className={`${base} ${sizes} ${variants}`}
      >
        <span>{showLivePrice ? `${label} · ${livePriceDisplay}` : label}</span>
        <span className="rounded bg-black/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold">
          {storeName}
        </span>
      </a>
      {showRegionToggle && (
        <button
          type="button"
          onClick={toggleRegion}
          className="font-mono text-[11px] text-slate-500 underline decoration-dotted hover:text-slate-900"
          title="Cambiar tienda de Amazon (España vs USA/Latam)"
        >
          {region === "ES" ? "¿En América? Cambiar a Amazon.com" : "¿En España? Cambiar a Amazon.es"}
        </button>
      )}
    </div>
  );
}
