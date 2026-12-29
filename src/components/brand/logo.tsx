/**
 * Logo Fideon: laço infinito com seta de retorno + logotipo "fideon".
 *
 * PROVISÓRIO: o símbolo abaixo é uma aproximação desenhada em código.
 * Substitua pelo SVG oficial exportado do Figma (IDV › 02 · Logo) assim que
 * possível — basta trocar o conteúdo de <FideonSymbol>.
 */
export function FideonSymbol({ className = "size-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 12C10 9.5 8.8 8 7 8a4 4 0 1 0 0 8c1.8 0 3-1.5 5-4 2-2.5 3.2-4 5-4a4 4 0 0 1 0 8c-1.2 0-2.1-.6-3-1.5" />
      <path d="M13.4 11.9l.4 2.8 2.8-.5" />
    </svg>
  );
}

export function Logo({
  className = "",
  tone = "brand",
}: {
  className?: string;
  tone?: "brand" | "white";
}) {
  const color = tone === "white" ? "text-white" : "text-brand-500";
  return (
    <span className={`inline-flex items-center gap-2 ${color} ${className}`}>
      <FideonSymbol className="size-[1.55em]" />
      <span className="font-display font-bold tracking-[-0.02em]">fideon</span>
    </span>
  );
}
