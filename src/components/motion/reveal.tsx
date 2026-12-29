"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Dispara as animações dos filhos quando o próprio elemento entra na tela.
 * Enquanto data-inview="false", toda animação interna fica pausada no
 * primeiro quadro (regra em globals.css). Dispara uma vez só.
 *
 * Gatilho pela borda, não por porcentagem: assim que o topo do elemento passa
 * de ~88% da altura da tela. Porcentagem falhava em blocos mais altos que a
 * tela (no celular, o conteúdo ficava visível e vazio por muito tempo).
 * Se o elemento já estiver acima da tela (link de âncora, recarregar no meio
 * da página), dispara na hora.
 */
export function Reveal({
  children,
  className,
  style,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  as?: "div" | "li";
}) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement & HTMLLIElement>}
      data-inview={inView}
      className={className}
      style={style}
    >
      {children}
    </Tag>
  );
}
