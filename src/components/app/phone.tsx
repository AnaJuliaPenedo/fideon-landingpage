/** Moldura de celular para exibir telas do app (proporção 402×874, iPhone 16 Pro). */
export function Phone({
  children,
  className = "w-[280px]",
  label,
}: {
  children: React.ReactNode;
  className?: string;
  /** Descrição da tela para leitores de tela. */
  label: string;
}) {
  return (
    <figure
      className={`shrink-0 rounded-[44px] bg-ink p-2 shadow-elevation-2 ${className}`}
      aria-label={label}
      role="img"
    >
      <div className="relative flex aspect-[402/874] flex-col overflow-hidden rounded-[36px] bg-white text-ink">
        {children}
      </div>
    </figure>
  );
}
