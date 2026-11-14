const perguntas = [
  {
    pergunta: "Quanto custa?",
    resposta: "Responda a objeção de preço de forma direta.",
  },
  {
    pergunta: "Para quem não serve?",
    resposta: "Ser honesto aqui aumenta a confiança e filtra leads ruins.",
  },
  {
    pergunta: "Como recebo o acesso?",
    resposta: "Explique o processo logo após a compra ou o cadastro.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-20">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Dúvidas frequentes
      </h2>

      <div className="mt-10 divide-y divide-black/5 dark:divide-white/10">
        {perguntas.map((item) => (
          <details key={item.pergunta} className="group py-5">
            <summary className="cursor-pointer list-none font-medium">
              {item.pergunta}
            </summary>
            <p className="mt-3 opacity-70">{item.resposta}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
