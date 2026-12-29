import { Phone } from "@/components/app/phone";
import { CustomizeScreen, RewardScreen, ScanScreen } from "@/components/app/screens";
import { Stamp } from "@/components/ui/stamp";
import { Reveal } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";

/*
 * Cada passo anima quando ele mesmo entra na tela: selo carimbado → linha se
 * desenha → celular sobe. No desktop os três entram juntos, então ganham um
 * pequeno escalonamento (--lg-d); no celular, um embaixo do outro, não precisam.
 */

// A jornada é contada com os próprios selos: ✓ → ✓ → ★ (a recompensa).
const passos = [
  {
    titulo: "Crie seu programa",
    texto: "Escolha a recompensa, quantas visitas valem o prêmio e as cores do cartão. Leva 2 minutos.",
    tela: <CustomizeScreen />,
    descricao: "Tela do app: personalizar a cor e o ícone dos selos do cartão",
    selo: "filled" as const,
    status: "dark" as const,
  },
  {
    titulo: "Registre cada visita",
    texto: "No caixa, aponte a câmera para o QR Code do cliente. O selo aparece na hora no cartão dele.",
    tela: <ScanScreen />,
    descricao: "Tela do app: câmera do caixa lendo o QR Code no celular da cliente e registrando a visita",
    selo: "filled" as const,
    status: "light" as const,
  },
  {
    titulo: "Entregue o prêmio",
    texto: "Cartão completo, cliente avisado. Ele mostra o celular e resgata a recompensa.",
    tela: <RewardScreen />,
    descricao: "Tela do app: recompensa conquistada, um café grátis para resgatar",
    selo: "reward" as const,
    status: "dark" as const,
  },
];

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="scroll-mt-20 bg-white">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 lg:py-32">
        <div className="max-w-[46rem]">
          <h2 className="type-h2">
            Do primeiro selo ao prêmio, sem cartão de papel
          </h2>
          <p className="mt-4 max-w-[36rem] text-base leading-6 text-gray-600">
            Funciona no celular que você já tem. Seu cliente junta selos a cada visita e você
            acompanha tudo.
          </p>
        </div>

        <ol className="mt-16 grid gap-16 lg:grid-cols-3 lg:gap-12">
          {passos.map((passo, i) => (
            <Reveal
              as="li"
              key={passo.titulo}
              className="flex flex-col [--d:0ms] lg:[--d:var(--lg-d)]"
              style={{ "--lg-d": `${i * 180}ms` } as React.CSSProperties}
            >
              <div className="flex items-center" aria-hidden="true">
                {/* Base vazia + selo carimbado por cima */}
                <span className="relative size-12">
                  <Stamp state="empty" className="absolute inset-0 size-12" />
                  <Stamp state={passo.selo} className="absolute inset-0 size-12" animate delay="var(--d)" />
                </span>
                {i < passos.length - 1 && (
                  <span className="ml-4 hidden h-0.5 flex-1 bg-brand-50 lg:-mr-12 lg:block">
                    <span
                      className="block h-full origin-left animate-draw bg-brand-200"
                      style={{ animationDelay: "calc(var(--d) + 200ms)" }}
                    />
                  </span>
                )}
              </div>
              <h3 className="mt-6 text-2xl leading-8 font-bold">{passo.titulo}</h3>
              {/* Altura mínima de 3 linhas para alinhar as telas entre as colunas */}
              <p className="mt-2 max-w-[22rem] text-base leading-6 text-gray-600 lg:min-h-[72px]">{passo.texto}</p>
              <div className="mt-8 flex h-[440px] justify-center overflow-hidden rounded-2xl bg-brand-50 pt-10">
                <div className="animate-rise-far" style={{ animationDelay: "calc(var(--d) + 100ms)" }}>
                  <Tilt max={6}>
                    <Phone label={passo.descricao} className="w-[256px]" status={passo.status}>
                      {passo.tela}
                    </Phone>
                  </Tilt>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
