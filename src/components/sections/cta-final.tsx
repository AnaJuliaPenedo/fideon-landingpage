import { WaitlistForm } from "@/components/waitlist/waitlist-form";

export function CtaFinal() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <span aria-hidden="true" className="absolute -top-56 left-[72%] size-[620px] rounded-full bg-white/[0.06]" />
      <span aria-hidden="true" className="absolute top-80 -left-40 size-[420px] rounded-full bg-white/[0.06]" />

      <div className="relative mx-auto w-full max-w-6xl px-6 pt-24 pb-20 lg:pt-32">
        <h2 className="max-w-[44rem] font-display text-[40px] leading-[48px] font-bold tracking-[-0.03em] sm:text-[56px] sm:leading-[64px]">
          Garanta sua vaga antes do lançamento
        </h2>
        <p className="mt-4 max-w-[36rem] text-base leading-6 text-gray-200">
          Deixe seu e-mail ou WhatsApp. A gente avisa quando a Fideon abrir.
        </p>
        <div className="mt-10 max-w-[44rem]">
          <WaitlistForm variant="compact" tone="dark" />
        </div>
      </div>
    </section>
  );
}
