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

// Segunda faixa com outra ordem, para as duas não andarem "espelhadas".
const negociosInvertidos = [...negocios.slice(5), ...negocios.slice(0, 5)].reverse();

function Chip({ label }: { label: string }) {
  return (
    <li className="shrink-0 cursor-default rounded-full border border-gray-100 bg-gray-25 px-6 py-2 text-base leading-8 font-medium whitespace-nowrap transition-[background-color,border-color,color,translate] duration-200 hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-500 hover:text-white">
      {label}
    </li>
  );
}

/**
 * Faixa infinita: a lista aparece duas vezes e anda -50%, emendando sem
 * corte. A segunda cópia é só visual (aria-hidden). Com "menos movimento",
 * vira uma lista estática que quebra linha.
 */
function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="flex w-max motion-safe:animate-marquee motion-safe:hover:[animation-play-state:paused] motion-reduce:w-auto"
      style={reverse ? { animationDirection: "reverse" } : undefined}
    >
      <ul className="flex gap-4 py-1 pr-4 motion-reduce:flex-wrap">
        {items.map((n) => (
          <Chip key={n} label={n} />
        ))}
      </ul>
      <ul className="flex gap-4 py-1 pr-4 motion-reduce:hidden" aria-hidden="true">
        {items.map((n) => (
          <Chip key={n} label={n} />
        ))}
      </ul>
    </div>
  );
}

export function ParaQuem() {
  return (
    <section id="para-quem" className="scroll-mt-20 overflow-hidden bg-white py-24 lg:py-32">
      <div className="mx-auto w-full max-w-6xl px-6">
        <h2 className="type-h2 max-w-[48rem]">
          Feito para o negócio de bairro
        </h2>
        <p className="mt-4 max-w-[36rem] text-base leading-6 text-gray-600">
          Se o seu cliente costuma voltar, a Fideon ajuda ele a voltar mais vezes.
        </p>
      </div>

      <div className="mt-12 flex flex-col gap-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] motion-reduce:mx-auto motion-reduce:max-w-6xl motion-reduce:px-6 motion-reduce:[mask-image:none]">
        <Marquee items={negocios} />
        <div className="motion-reduce:hidden" aria-hidden="true">
          <Marquee items={negociosInvertidos} reverse />
        </div>
      </div>
    </section>
  );
}
