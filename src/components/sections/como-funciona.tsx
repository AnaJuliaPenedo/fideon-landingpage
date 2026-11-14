const passos = [
  { titulo: "Primeiro passo", texto: "O que a pessoa faz para começar." },
  { titulo: "Segundo passo", texto: "O que acontece em seguida." },
  { titulo: "Terceiro passo", texto: "O resultado que ela recebe." },
];

export function ComoFunciona() {
  return (
    <section
      id="como-funciona"
      className="border-y border-black/5 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02]"
    >
      <div className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Como funciona
        </h2>

        <ol className="mt-12 grid gap-8 sm:grid-cols-3">
          {passos.map((passo, i) => (
            <li key={passo.titulo}>
              <span className="flex size-9 items-center justify-center rounded-full border border-black/10 text-sm font-medium dark:border-white/15">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-medium">{passo.titulo}</h3>
              <p className="mt-2 opacity-70">{passo.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
