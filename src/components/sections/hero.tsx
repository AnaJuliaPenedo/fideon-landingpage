import { site } from "@/config/site";
import { Logo } from "@/components/brand/logo";
import { Phone } from "@/components/app/phone";
import { LoyaltyCard, ProfileScreen, VisitToast } from "@/components/app/screens";
import { WaitlistForm } from "@/components/waitlist/waitlist-form";

export function Hero() {
  return (
    <section id="lista" className="relative overflow-hidden bg-brand-500 text-white">
      {/* Círculos de fundo da IDV: branco a 7–8%, vazando pelas bordas, no máximo dois */}
      <span aria-hidden="true" className="absolute -top-64 left-[62%] size-[760px] rounded-full bg-white/[0.07]" />
      <span aria-hidden="true" className="absolute top-[640px] -left-56 size-[520px] rounded-full bg-white/[0.07]" />

      <div className="relative mx-auto w-full max-w-6xl px-6">
        <header className="flex h-20 items-center gap-8">
          <a href="#lista" aria-label="Fideon, início" className="text-[22px]">
            <Logo tone="white" />
          </a>
          <nav aria-label="Seções" className="ml-auto hidden gap-8 text-[15px] font-medium md:flex">
            {site.nav.map((item) => (
              <a key={item.href} href={item.href} className="text-white/85 transition-colors hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#form-lista"
            className="ml-auto rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-brand-600 transition-colors hover:bg-brand-50 md:ml-0"
          >
            {site.cta.label}
          </a>
        </header>

        <div className="grid items-center gap-12 pt-10 pb-24 lg:grid-cols-[minmax(0,600px)_1fr] lg:gap-16 lg:pt-14 lg:pb-28">
          <div className="flex flex-col gap-7">
            <span className="self-start rounded-full bg-reward-50 px-2.5 py-1 text-[11px] font-bold tracking-[0.08em] text-reward-800 uppercase">
              Lançamento em 2027
            </span>
            <h1 className="font-display text-[clamp(3rem,6.4vw,5.25rem)] leading-[1.02] font-extrabold tracking-[-0.035em]">
              Seu cliente volta mais. Sem papel.
            </h1>
            <p className="max-w-[34rem] text-lg leading-[1.6] font-medium text-white/90 sm:text-[19px]">
              A Fideon troca o cartão fidelidade de papel por um cartão no celular. Você cria seu
              programa em 2 minutos e vê quem voltou, visita após visita.
            </p>

            <div id="form-lista" className="scroll-mt-6 rounded-xl bg-white p-6 text-ink shadow-elevation-2 sm:p-7">
              <h2 className="mb-5 text-lg font-bold">Entre na lista e seja avisado no lançamento</h2>
              <WaitlistForm />
            </div>
          </div>

          {/* Composição do app — o único momento animado da página */}
          <div className="relative h-[470px] sm:h-[640px]" aria-label="Prévia do app Fideon" role="group">
            <div className="absolute top-0 left-1/2 h-[700px] w-[536px] origin-top -translate-x-1/2 scale-[0.66] sm:scale-100">
              <div className="animate-rise absolute top-0 right-0">
                <Phone label="Tela do app: perfil da cliente Ana Paula, com 9 de 10 selos" className="w-[300px]">
                  <ProfileScreen />
                </Phone>
              </div>
              <div className="animate-rise absolute top-[410px] -left-2 rotate-[4deg] rounded-[24px] shadow-[0_28px_60px_-16px_rgb(6_61_40/0.65)]" style={{ animationDelay: "180ms" }}>
                <LoyaltyCard />
              </div>
              <div className="animate-rise absolute top-[120px] left-0" style={{ animationDelay: "420ms" }}>
                <VisitToast />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
