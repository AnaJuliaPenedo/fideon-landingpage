"use client";

import { Phone } from "@/components/app/phone";
import { LoyaltyCard, ProfileScreen, VisitToast } from "@/components/app/screens";
import { Tilt } from "@/components/motion/tilt";
import { GOAL, useBusiness } from "./business";

const INTRO_DELAY = 650; // celular sobe, cartão chega, então os selos são carimbados
const INTRO_STEP = 120;

/**
 * Composição do hero: celular com o perfil do cliente, cartão fidelidade e
 * notificação. É interativa:
 * - o negócio escolhido no formulário troca loja, cor do cartão e recompensa;
 * - tocar no cartão carimba uma visita; no 10º selo o prêmio é liberado.
 *
 * O palco tem 560×720 e se encolhe para caber no espaço disponível (largura
 * e altura do pai), sem JavaScript: a razão é calculada no CSS (globals.css,
 * .hero-stage).
 */
export function HeroStage() {
  const { id, business, visits, stamped, round, stamp, switched } = useBusiness();
  const first = business.client.split(" ")[0];
  const complete = visits >= GOAL;


  const message = complete
    ? `${first} ganhou ${business.reward} 🎉`
    : `${first} voltou pela ${visits}ª vez ${business.emoji}`;

  return (
    <div className="hero-stage-box relative size-full">
      <div className="hero-stage absolute top-1/2 left-1/2 h-[720px] w-[560px]">
        {/* Celular */}
        <div className="absolute top-0 right-0 animate-rise-far">
          <Tilt max={6}>
            <Phone label={`Tela do app: perfil de ${business.client}, com ${visits} de ${GOAL} selos`} className="w-[300px]" status="light">
              <ProfileScreen client={business.client} initials={business.initials} visits={visits} reward={business.reward} />
            </Phone>
          </Tilt>
        </div>

        {/* Cartão fidelidade: tocar carimba uma visita */}
        <div className="absolute top-[424px] -left-2 animate-rise-far" style={{ animationDelay: "200ms" }}>
          <button
            type="button"
            onClick={stamp}
            aria-label={
              complete
                ? `Cartão completo: ${business.reward} liberado. Toque para começar um cartão novo.`
                : `Carimbar uma visita no cartão de ${business.client}. ${visits} de ${GOAL} selos.`
            }
            className="group block rotate-[4deg] cursor-pointer rounded-[24px] text-left shadow-[0_28px_60px_-16px_rgb(6_61_40/0.65)] transition-[rotate,scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-[2deg] hover:scale-[1.02] active:scale-[0.98]"
          >
            <LoyaltyCard
              key={`${id}-${round}`}
              store={business.store}
              reward={business.reward}
              client={business.client}
              color={business.card}
              visits={visits}
              introDelay={stamped === 0 && !switched ? INTRO_DELAY : 0}
              introStep={stamped === 0 && !switched ? INTRO_STEP : 40}
              freshIndex={stamped > 0 ? visits - 1 : undefined}
            />
            {complete && <Confetti key={round} />}
          </button>

          {/* Convite para interagir: some depois do primeiro toque */}
          {stamped === 0 && (
            <span
              aria-hidden="true"
              className="absolute -top-14 left-8 flex animate-rise items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white shadow-elevation-2 [animation-delay:2.4s]"
            >
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-reward-400" />
                <span className="relative size-2 rounded-full bg-reward-400" />
              </span>
              Toque no cartão para carimbar
            </span>
          )}
        </div>

        {/* Notificação: chega na entrada e a cada novo selo */}
        <div className="absolute top-[128px] left-0">
          <div
            key={`${stamped}-${id}`}
            className="animate-slide-in"
            style={{ animationDelay: stamped === 0 && !switched ? "1500ms" : "0ms" }}
            role="status"
          >
            <VisitToast store={business.store} message={message} />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Explosão curta de selos e estrelas quando o cartão completa. */
function Confetti() {
  const pieces = Array.from({ length: 14 }, (_, i) => {
    const angle = (i / 14) * Math.PI * 2;
    const dist = 120 + (i % 3) * 40;
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist - 40,
      color: ["bg-reward-400", "bg-white", "bg-brand-200", "bg-reward-100"][i % 4],
      size: i % 2 ? "size-2" : "size-3",
    };
  });
  return (
    <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2">
      {pieces.map((p, i) => (
        <span
          key={i}
          className={`absolute animate-burst rounded-full ${p.color} ${p.size}`}
          style={{ "--bx": `${p.x}px`, "--by": `${p.y}px` } as React.CSSProperties}
        />
      ))}
    </span>
  );
}

