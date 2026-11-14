import { site } from "@/config/site";

export function CtaFinal() {
  return (
    <section id="contato" className="mx-auto max-w-5xl px-6 py-24 text-center">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Pronto para começar?
      </h2>
      <p className="mx-auto mt-4 max-w-md opacity-70">
        Repita a promessa e remova o atrito: sem cartão, cancela quando quiser,
        resposta em 24h.
      </p>

      <a
        href={site.cta.href}
        className="mt-8 inline-block rounded-full bg-foreground px-6 py-3 font-medium text-background"
      >
        {site.cta.label}
      </a>
    </section>
  );
}
