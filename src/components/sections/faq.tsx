import { site } from "@/config/site";
import { Icon } from "@/components/ui/icon";

// ⚠ Respostas marcadas com * precisam de confirmação antes de publicar.
const perguntas = [
  {
    pergunta: "Quando a Fideon lança?",
    resposta: "A previsão é o primeiro semestre de 2027. Quem está na lista recebe o convite antes de todo mundo.", // *
  },
  {
    pergunta: "Quanto vai custar?",
    resposta: "Vai ter um plano grátis para começar. O Fideon Pro libera clientes ilimitados, campanhas e relatórios completos.",
  },
  {
    pergunta: "Meu cliente precisa baixar um aplicativo?",
    resposta: "Não. O cartão fica na carteira do celular do cliente, no Apple Wallet ou no Google Wallet.", // *
  },
  {
    pergunta: "Preciso de alguma máquina no caixa?",
    resposta: "Não. Você registra a visita pelo seu celular, escaneando o QR Code do cliente.",
  },
  {
    pergunta: "O que acontece quando eu entro na lista?",
    resposta: "Você recebe a confirmação da sua vaga e, no lançamento, o convite com 30 dias de Fideon Pro grátis.", // *
  },
];

export function Faq() {
  return (
    <section id="perguntas" className="scroll-mt-4 bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-24 lg:grid-cols-[440px_1fr] lg:gap-20 lg:py-32">
        <div>
          <h2 className="font-display text-[clamp(2.25rem,4vw,3rem)] leading-[1.15] font-bold tracking-[-0.02em]">
            Perguntas frequentes
          </h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-gray-600">
            Ficou alguma dúvida? Escreva para{" "}
            <a href={`mailto:${site.contactEmail}`} className="font-semibold text-brand-600 underline underline-offset-4">
              {site.contactEmail}
            </a>
            .
          </p>
        </div>

        <div className="border-t border-gray-100">
          {perguntas.map((item, i) => (
            <details key={item.pergunta} open={i === 0} className="group border-b border-gray-100 py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {item.pergunta}
                <Icon
                  name="chevronDown"
                  className="size-6 shrink-0 text-brand-500 transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 max-w-[40rem] text-[17px] leading-[1.6] text-gray-600">{item.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
