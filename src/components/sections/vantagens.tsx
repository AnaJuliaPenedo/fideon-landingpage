import { Stamp } from "@/components/ui/stamp";

// ⚠ Oferta a confirmar com o time antes de publicar (30 dias de Pro).
const vantagens = [
  {
    titulo: "Convite antes de todo mundo",
    texto: "Você recebe o acesso no dia do lançamento, antes da abertura geral.",
  },
  {
    titulo: "30 dias do Fideon Pro",
    texto: "Clientes ilimitados, campanhas e relatórios completos, sem pagar nada no primeiro mês.",
  },
  {
    titulo: "Ajuda para montar seu programa",
    texto: "A gente sugere a recompensa e o número de visitas que fazem sentido para o seu negócio.",
  },
];

export function Vantagens() {
  return (
    <section className="bg-reward-50">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-24 lg:grid-cols-[380px_1fr] lg:gap-20">
        <p className="text-reward-800">
          <span className="block font-display text-[clamp(8rem,16vw,12.5rem)] leading-[0.9] font-extrabold tracking-[-0.05em]">
            30
          </span>
          <span className="mt-2 block font-display text-[32px] leading-[1.15] font-bold tracking-[-0.02em]">
            dias de Fideon Pro grátis
          </span>
        </p>
        <div>
          <h2 className="font-display text-[clamp(2rem,3.4vw,2.5rem)] leading-[1.15] font-bold tracking-[-0.02em]">
            Quem entra na lista começa antes
          </h2>
          <ul className="mt-8 flex flex-col gap-6">
            {vantagens.map((v) => (
              <li key={v.titulo} className="flex gap-4">
                <Stamp state="reward" className="mt-0.5 size-8" />
                <div>
                  <h3 className="text-base font-bold">{v.titulo}</h3>
                  <p className="mt-1 max-w-[34rem] text-[17px] leading-[1.6] text-gray-600">{v.texto}</p>
                </div>
              </li>
            ))}
          </ul>
          <a
            href="#form-lista"
            className="mt-10 inline-flex h-[52px] items-center rounded-lg bg-ink px-7 text-base font-bold text-white transition-colors hover:bg-gray-800"
          >
            Entrar na lista
          </a>
        </div>
      </div>
    </section>
  );
}
