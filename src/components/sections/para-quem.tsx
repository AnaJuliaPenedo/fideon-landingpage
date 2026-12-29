const negocios = [
  "☕ Cafeterias",
  "🥐 Padarias",
  "💈 Barbearias",
  "💅 Salões e esmalterias",
  "🍔 Lanchonetes",
  "🍧 Açaí e sorvete",
  "🐶 Pet shops",
  "🧺 Lavanderias",
  "🍕 Pizzarias",
  "🚗 Lava-rápidos",
];

export function ParaQuem() {
  return (
    <section id="para-quem" className="scroll-mt-4 bg-white">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 lg:py-32">
        <h2 className="max-w-[48rem] font-display text-[clamp(2.25rem,4vw,3rem)] leading-[1.15] font-bold tracking-[-0.02em]">
          Feito para o negócio de bairro
        </h2>
        <p className="mt-4 max-w-[36rem] text-[17px] leading-[1.6] text-gray-600">
          Se o seu cliente costuma voltar, a Fideon ajuda ele a voltar mais vezes.
        </p>
        <ul className="mt-10 flex flex-wrap gap-3">
          {negocios.map((n) => (
            <li
              key={n}
              className="rounded-full border border-gray-100 bg-gray-25 px-5 py-3 text-base font-medium"
            >
              {n}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
