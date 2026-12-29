import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { palettes, symbolPaths, SYMBOL_VIEWBOX } from "@/components/brand/logo";
import { site } from "@/config/site";

/**
 * Prévia do link (WhatsApp, LinkedIn, Instagram, X): gerada no build.
 * Fontes da IDV em .woff (o gerador não lê woff2), com só os caracteres latinos.
 */

export const alt = `${site.name}: ${site.tagline}. Cartão fidelidade digital para pequenos negócios.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const c = { ...palettes.white, main: "rgba(255,255,255,0.62)" };
const symbol = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${SYMBOL_VIEWBOX}">${symbolPaths
    .map(([tone, d]) => `<path fill="${c[tone]}" d="${d}"/>`)
    .join("")}</svg>`,
)}`;

const fonts = join(process.cwd(), "src/app/_og-fonts");
const [sora, jakarta] = await Promise.all([
  readFile(join(fonts, "sora-800-latin.woff")),
  readFile(join(fonts, "plus-jakarta-sans-500-latin.woff")),
]);

const STAMPS = 10;
const FILLED = 7;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0F9960",
          color: "#ffffff",
          fontFamily: "Jakarta",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -260,
            right: -200,
            width: 720,
            height: 720,
            borderRadius: 720,
            background: "rgba(255,255,255,0.07)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse só aceita <img> */}
          <img src={symbol} width={104} height={51} alt="" />
          <div style={{ fontFamily: "Sora", fontSize: 48, letterSpacing: -1.5 }}>fideon</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontFamily: "Sora", fontSize: 88, lineHeight: 1, letterSpacing: -3.5, maxWidth: 960 }}>
            Seu cliente volta mais. Sem papel.
          </div>
          <div style={{ fontSize: 32, lineHeight: 1.25, color: "rgba(255,255,255,0.88)", maxWidth: 820 }}>
            Cartão fidelidade digital para o negócio de bairro.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {Array.from({ length: STAMPS }, (_, i) => {
              const last = i === STAMPS - 1;
              const filled = i < FILLED;
              return (
                <div
                  key={i}
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 48,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: last ? "#F59E0B" : filled ? "#ffffff" : "rgba(255,255,255,0.18)",
                  }}
                >
                  {last ? (
                    <svg width="26" height="26" viewBox="0 0 24 24">
                      <path fill="#ffffff" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
                    </svg>
                  ) : filled ? (
                    <svg width="24" height="24" viewBox="0 0 24 24">
                      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#0F9960" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : null}
                </div>
              );
            })}
          </div>
          <div
            style={{
              display: "flex",
              padding: "12px 24px",
              borderRadius: 999,
              background: "#FEF3C7",
              color: "#92400E",
              fontSize: 26,
            }}
          >
            Lista de lançamento aberta
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Sora", data: sora, weight: 800, style: "normal" },
        { name: "Jakarta", data: jakarta, weight: 500, style: "normal" },
      ],
    },
  );
}
