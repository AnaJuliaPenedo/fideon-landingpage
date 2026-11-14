import { site } from "@/config/site";

export function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24 text-center sm:py-32">
      <p className="mb-4 text-sm font-medium uppercase tracking-widest opacity-60">
        Para quem é este produto
      </p>

      <h1 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
        A transformação que você entrega, em uma frase
      </h1>

      <p className="mx-auto mt-6 max-w-xl text-lg opacity-70">
        Um parágrafo de apoio explicando o que é, para quem é e por que funciona.
        Evite jargão: fale do resultado.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href={site.cta.href}
          className="rounded-full bg-foreground px-6 py-3 font-medium text-background"
        >
          {site.cta.label}
        </a>
        <a
          href="#como-funciona"
          className="rounded-full border border-black/10 px-6 py-3 font-medium dark:border-white/15"
        >
          Ver como funciona
        </a>
      </div>

      <p className="mt-6 text-sm opacity-60">
        Prova social curta: &ldquo;+500 clientes&rdquo;, &ldquo;nota 4,9&rdquo;,
        etc.
      </p>
    </section>
  );
}
