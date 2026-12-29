import { Phone } from "@/components/app/phone";
import { ClientsScreen, NotificationsScreen } from "@/components/app/screens";
import { Stamp } from "@/components/ui/stamp";

const itens = [
  {
    titulo: "Clientes em ordem de visita",
    texto: "Veja quantas vezes cada um voltou e quando foi a última.",
  },
  {
    titulo: "Quem está perto do prêmio",
    texto: "Saiba quem precisa de só mais uma visita para ganhar.",
  },
  {
    titulo: "Aviso no celular do cliente",
    texto: "Lembre quem está sumido de que o café grátis está esperando.",
  },
];

export function Painel() {
  return (
    <section className="overflow-hidden bg-gray-25">
      <div className="mx-auto grid w-full max-w-6xl items-end gap-16 px-6 pt-24 lg:grid-cols-[520px_1fr] lg:gap-24 lg:pt-32">
        <div className="lg:pb-32">
          <h2 className="font-display text-[clamp(2.25rem,4vw,3rem)] leading-[1.15] font-bold tracking-[-0.02em]">
            Saiba quem volta e quem sumiu
          </h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-gray-600">
            O cartão de papel não conta nada. Na Fideon, cada visita vira informação para você
            chamar o cliente de volta.
          </p>
          <ul className="mt-10 flex flex-col gap-6">
            {itens.map((item) => (
              <li key={item.titulo} className="flex gap-4">
                <Stamp className="mt-0.5 size-8" />
                <div>
                  <h3 className="text-base font-bold">{item.titulo}</h3>
                  <p className="mt-1 text-[17px] leading-[1.6] text-gray-600">{item.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Telas sangrando pela base da seção */}
        <div className="relative mx-auto h-[480px] w-full max-w-[560px] sm:h-[560px]">
          <div className="absolute top-0 left-0 sm:left-6">
            <Phone label="Tela do app: lista de clientes com o progresso de cada um" className="w-[250px] sm:w-[290px]">
              <ClientsScreen />
            </Phone>
          </div>
          <div className="absolute top-16 right-0 sm:top-20">
            <Phone label="Tela do app: notificações de clientes que atingiram a meta" className="w-[230px] sm:w-[280px]">
              <NotificationsScreen />
            </Phone>
          </div>
        </div>
      </div>
    </section>
  );
}
