import { Phone } from "@/components/app/phone";
import { CustomizeScreen, RewardScreen, ScanScreen } from "@/components/app/screens";
import { Stamp } from "@/components/ui/stamp";

// A jornada é contada com os próprios selos: ✓ → ✓ → ★ (a recompensa).
const passos = [
  {
    titulo: "Crie seu programa",
    texto: "Escolha a recompensa, quantas visitas valem o prêmio e as cores do cartão. Leva 2 minutos.",
    tela: <CustomizeScreen />,
    descricao: "Tela do app: personalizar a cor e o ícone dos selos do cartão",
    selo: "filled" as const,
  },
  {
    titulo: "Registre cada visita",
    texto: "No caixa, escaneie o QR Code do cliente. O selo aparece na hora no cartão dele.",
    tela: <ScanScreen />,
    descricao: "Tela do app: câmera lendo o QR Code da cliente para registrar a visita",
    selo: "filled" as const,
  },
  {
    titulo: "Entregue o prêmio",
    texto: "Cartão completo, cliente avisado. Ele mostra o celular e resgata a recompensa.",
    tela: <RewardScreen />,
    descricao: "Tela do app: recompensa conquistada, um café grátis para resgatar",
    selo: "reward" as const,
  },
];

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="scroll-mt-4 bg-white">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 lg:py-32">
        <div className="max-w-[46rem]">
          <h2 className="font-display text-[clamp(2.25rem,4vw,3rem)] leading-[1.15] font-bold tracking-[-0.02em]">
            Do primeiro selo ao prêmio, sem cartão de papel
          </h2>
          <p className="mt-4 max-w-[36rem] text-[17px] leading-[1.6] text-gray-600">
            Funciona no celular que você já tem. Seu cliente junta selos a cada visita e você
            acompanha tudo.
          </p>
        </div>

        <ol className="mt-16 grid gap-14 lg:grid-cols-3 lg:gap-12">
          {passos.map((passo, i) => (
            <li key={passo.titulo} className="flex flex-col">
              <div className="flex items-center" aria-hidden="true">
                <Stamp state={passo.selo} className="size-12" />
                {i < passos.length - 1 && (
                  <span className="ml-3 hidden h-0.5 flex-1 bg-brand-100 lg:-mr-12 lg:block" />
                )}
              </div>
              <h3 className="mt-6 text-[22px] font-bold">{passo.titulo}</h3>
              {/* Altura mínima de 3 linhas para alinhar as telas entre as colunas */}
              <p className="mt-2 max-w-[22rem] text-[17px] leading-[1.6] text-gray-600 lg:min-h-[82px]">{passo.texto}</p>
              <div className="mt-7 flex h-[420px] justify-center overflow-hidden rounded-xl bg-brand-50 pt-10">
                <Phone label={passo.descricao} className="w-[250px]">
                  {passo.tela}
                </Phone>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
