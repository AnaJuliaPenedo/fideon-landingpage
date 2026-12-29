import { Stamp } from "@/components/ui/stamp";
import { Reveal } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { Tilt } from "@/components/motion/tilt";
import { FideonSymbol } from "@/components/brand/logo";

// ⚠ Oferta e nome "Fundador" a confirmar com o time antes de publicar (30 dias de Pro).
const vantagens = [
  {
    titulo: "30 dias de Fideon Pro grátis",
    texto: "Clientes ilimitados, campanhas e relatórios completos, sem pagar nada no primeiro mês.",
  },
  {
    titulo: "Convite antes de todo mundo",
    texto: "Você abre a Fideon no dia do lançamento, antes da abertura geral.",
  },
  {
    titulo: "Ajuda para montar seu programa",
    texto: "A gente sugere a recompensa e o número de visitas certos para o seu negócio.",
  },
];

export function Vantagens() {
  return (
    <section className="relative overflow-hidden bg-brand-900 text-white">
      {/* Luz âmbar atrás do cartão */}
      <span aria-hidden="true" className="absolute top-1/2 right-[-10%] size-[640px] -translate-y-1/2 rounded-full bg-reward-400/20 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 px-6 py-24 lg:grid-cols-[1fr_496px] lg:gap-24 lg:py-32">
        <Reveal>
          <span className="inline-flex rounded-full bg-reward-400 px-2 py-1 text-xs leading-4 font-bold tracking-[0.08em] text-ink uppercase">
            Só para quem entra na lista
          </span>
          <h2 className="type-h2 mt-6 max-w-[28rem]">Entre agora e comece como Fundador</h2>
          <p className="mt-4 max-w-[30rem] text-base leading-6 text-white/80">
            Os primeiros negócios da lista abrem a Fideon antes de todo mundo, com o plano Pro
            liberado e a gente do lado para montar o programa.
          </p>
          <ul className="mt-8 flex flex-col gap-6">
            {vantagens.map((v, i) => (
              <li key={v.titulo} className="flex gap-4">
                <Stamp state="reward" className="size-8" animate delay={250 + i * 150} />
                <div>
                  <h3 className="text-base leading-6 font-bold">{v.titulo}</h3>
                  <p className="mt-1 max-w-[30rem] text-base leading-6 text-white/70">{v.texto}</p>
                </div>
              </li>
            ))}
          </ul>
          <a
            href="#form-lista"
            className="mt-10 inline-flex h-12 items-center rounded-lg bg-reward-400 px-6 text-base font-bold text-ink transition-[background-color,scale] hover:bg-reward-100 active:scale-[0.97]"
          >
            Quero ser Fundador
          </a>
        </Reveal>

        <Reveal className="relative mx-auto w-full max-w-[496px]">
          {/* Cartão comum, atrás, para dar profundidade */}
          <div aria-hidden="true" className="absolute inset-x-8 -top-8 h-full -rotate-6 rounded-3xl bg-brand-500 opacity-80 shadow-elevation-2" />
          <Tilt max={10}>
            <FounderCard />
          </Tilt>
          <p className="mt-8 hidden text-center text-sm leading-6 text-white/60 pointer-fine:block">Passe o mouse no cartão</p>
        </Reveal>
      </div>
    </section>
  );
}

function FounderCard() {
  return (
    <div
      role="img"
      aria-label="Cartão Fundador Fideon: 30 dias de Fideon Pro grátis"
      className="relative aspect-[8/5] overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#fde68a_0%,#f59e0b_45%,#d97706_100%)] p-6 text-ink shadow-[0_40px_80px_-24px_rgb(0_0_0/0.6)] ring-1 ring-white/40 sm:p-8"
    >
      {/* Textura de linhas finas, como cartão de membro */}
      <span aria-hidden="true" className="absolute inset-0 opacity-25 [background:repeating-linear-gradient(115deg,transparent_0_10px,rgb(255_255_255/0.35)_10px_11px)]" />
      {/* Brilho que passa uma vez ao aparecer */}
      <span aria-hidden="true" className="absolute inset-y-0 -left-1/2 w-1/2 animate-shine bg-[linear-gradient(100deg,transparent,rgb(255_255_255/0.6),transparent)]" />
      {/* Brilho que acompanha o cursor (vars do <Tilt>) */}
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-0 transition-opacity duration-300 group-data-[tilting=true]/tilt:opacity-100 [background:radial-gradient(circle_at_var(--gx,50%)_var(--gy,50%),rgb(255_255_255/0.55),transparent_50%)]"
      />

      <div className="relative flex h-full flex-col">
        <div className="flex items-center gap-2">
          <FideonSymbol className="h-6 w-auto" />
          <span className="font-display text-base leading-6 font-bold">Cartão Fundador</span>
          <span className="ml-auto rounded-full bg-ink px-2 py-1 text-xs leading-4 font-bold tracking-[0.08em] text-reward-100 uppercase">
            Pro
          </span>
        </div>

        <div className="mt-auto flex items-end gap-4">
          <span className="font-display text-[80px] leading-[72px] font-extrabold tracking-[-0.05em] sm:text-[112px] sm:leading-[96px]">
            <CountUp to={30} />
          </span>
          <span className="mb-2 font-display text-xl leading-6 font-bold sm:text-2xl sm:leading-8">
            dias de Pro
            <br />
            grátis
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2 border-t border-ink/15 pt-4">
          {Array.from({ length: 3 }, (_, i) => (
            <Stamp key={i} state="filled" className="size-6 bg-ink! text-reward-100!" animate delay={600 + i * 150} />
          ))}
          <span className="ml-auto text-sm leading-6 font-semibold">Lançamento 2027</span>
        </div>
      </div>
    </div>
  );
}
