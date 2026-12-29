/**
 * Celular realista (proporção 402×874, iPhone 16 Pro): aro de titânio,
 * botões laterais, borda preta, Dynamic Island, barra de status, reflexo no
 * vidro e indicador de início. Tudo é medido em cqw (largura do próprio
 * aparelho), então a moldura fica proporcional em qualquer tamanho.
 */
export function Phone({
  children,
  className = "w-[280px]",
  label,
  status = "dark",
  interactive = false,
}: {
  children: React.ReactNode;
  className?: string;
  /** Descrição da tela para leitores de tela. */
  label: string;
  /** Cor dos ícones da barra de status: "light" sobre telas escuras ou verdes. */
  status?: "light" | "dark";
  /** Tela com elementos clicáveis: deixa de ser uma imagem para leitores de tela. */
  interactive?: boolean;
}) {
  const ink = status === "light" ? "text-white" : "text-ink";
  return (
    <figure
      className={`relative shrink-0 [container-type:inline-size] ${className}`}
      {...(interactive ? { role: "group", "aria-label": label } : { role: "img", "aria-label": label })}
    >
      {/* Botões laterais: ação e volume à esquerda, power à direita */}
      <span aria-hidden="true" className="absolute top-[19cqw] -left-[0.9cqw] h-[7cqw] w-[1.4cqw] rounded-l-[1cqw] bg-[linear-gradient(90deg,#4a4a4e,#a1a1a6)]" />
      <span aria-hidden="true" className="absolute top-[31cqw] -left-[0.9cqw] h-[13cqw] w-[1.4cqw] rounded-l-[1cqw] bg-[linear-gradient(90deg,#4a4a4e,#a1a1a6)]" />
      <span aria-hidden="true" className="absolute top-[46cqw] -left-[0.9cqw] h-[13cqw] w-[1.4cqw] rounded-l-[1cqw] bg-[linear-gradient(90deg,#4a4a4e,#a1a1a6)]" />
      <span aria-hidden="true" className="absolute top-[36cqw] -right-[0.9cqw] h-[20cqw] w-[1.4cqw] rounded-r-[1cqw] bg-[linear-gradient(270deg,#4a4a4e,#a1a1a6)]" />

      {/* Aro de titânio */}
      <div className="relative rounded-[16.5cqw] bg-[linear-gradient(145deg,#e3e3e8_0%,#8e8e93_18%,#3a3a3c_45%,#6e6e73_70%,#d1d1d6_100%)] p-[1cqw] shadow-[0_50px_100px_-30px_rgb(6_61_40/0.55),0_30px_60px_-30px_rgb(0_0_0/0.45)]">
        {/* Borda preta do vidro */}
        <div className="rounded-[15.5cqw] bg-[#0b0b0c] p-[2.6cqw] shadow-[inset_0_0_0_0.4cqw_#1c1c1e]">
          <div className="relative flex aspect-[402/874] flex-col overflow-hidden rounded-[13cqw] bg-white text-ink">
            {children}

            {/* Barra de status */}
            <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 z-20 flex h-[12cqw] items-center justify-between px-[8cqw] pt-[1cqw] text-[3.6cqw] font-semibold ${ink}`}>
              <span>9:41</span>
              <span className="flex items-center gap-[1.2cqw]">
                <svg viewBox="0 0 18 12" className="h-[2.8cqw]" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
                <svg viewBox="0 0 16 12" className="h-[2.8cqw]" fill="currentColor"><path d="M8 2.6c2.2 0 4.2.9 5.7 2.3l1.3-1.3A9.9 9.9 0 0 0 8 .8 9.9 9.9 0 0 0 1 3.6l1.3 1.3A8 8 0 0 1 8 2.6Zm0 3.6c1.2 0 2.3.5 3.2 1.2l1.3-1.3A6.4 6.4 0 0 0 8 4.4a6.4 6.4 0 0 0-4.5 1.7l1.3 1.3c.9-.8 2-1.2 3.2-1.2Zm0 3.5L6.3 8.1a2.6 2.6 0 0 1 3.4 0L8 9.7Z" /></svg>
                <span className="relative flex h-[3cqw] w-[6.4cqw] items-center rounded-[1cqw] border-[0.3cqw] border-current/40 p-[0.4cqw]">
                  <span className="h-full w-[78%] rounded-[0.5cqw] bg-current" />
                </span>
              </span>
            </div>

            {/* Dynamic Island */}
            <span aria-hidden="true" className="pointer-events-none absolute top-[2.6cqw] left-1/2 z-30 h-[8.6cqw] w-[30cqw] -translate-x-1/2 rounded-full bg-black" />

            {/* Reflexo no vidro */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(115deg,rgb(255_255_255/0.16)_0%,rgb(255_255_255/0.04)_28%,transparent_42%)]" />

            {/* Indicador de início */}
            <span aria-hidden="true" className={`pointer-events-none absolute bottom-[1.8cqw] left-1/2 z-30 h-[1.3cqw] w-[34cqw] -translate-x-1/2 rounded-full ${status === "light" ? "bg-white/80" : "bg-ink/80"}`} />
          </div>
        </div>
      </div>
    </figure>
  );
}
