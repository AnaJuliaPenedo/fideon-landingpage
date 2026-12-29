"use client";

import { useRef } from "react";

/**
 * Inclina o conteúdo na direção do cursor, como se fosse um objeto na mão,
 * e expõe a posição do cursor em --gx/--gy (para brilhos nos filhos, que
 * podem usar group-data-[tilting=true]/tilt). Só com mouse (em toque não faz sentido) e só para
 * quem não pediu menos movimento. Volta ao lugar quando o cursor sai.
 */
export function Tilt({
  children,
  className = "",
  max = 8,
}: {
  children: React.ReactNode;
  className?: string;
  /** Inclinação máxima em graus. */
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  function allowed(e: React.PointerEvent) {
    return e.pointerType === "mouse" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || !allowed(e)) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width; // 0 → 1
    const y = (e.clientY - r.top) / r.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--rx", `${(0.5 - y) * max * 2}deg`);
      el.style.setProperty("--ry", `${(x - 0.5) * max * 2}deg`);
      el.style.setProperty("--gx", `${x * 100}%`);
      el.style.setProperty("--gy", `${y * 100}%`);
      el.dataset.tilting = "true";
    });
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.dataset.tilting = "false";
  }

  return (
    <div className={`[perspective:1200px] ${className}`}>
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        data-tilting="false"
        className="group/tilt relative transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] [transform-style:preserve-3d] data-[tilting=true]:duration-150"
      >
        {children}
      </div>
    </div>
  );
}
