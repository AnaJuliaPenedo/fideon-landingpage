const beneficios = [
  {
    titulo: "Benefício um",
    texto: "O que a pessoa ganha. Resultado concreto, não característica.",
  },
  {
    titulo: "Benefício dois",
    texto: "Uma dor que deixa de existir depois de usar o produto.",
  },
  {
    titulo: "Benefício três",
    texto: "O diferencial que a concorrência não oferece.",
  },
];

export function Beneficios() {
  return (
    <section id="beneficios" className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Por que vale a pena
      </h2>

      <div className="mt-12 grid gap-8 sm:grid-cols-3">
        {beneficios.map((item) => (
          <div key={item.titulo}>
            <h3 className="text-lg font-medium">{item.titulo}</h3>
            <p className="mt-2 opacity-70">{item.texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
