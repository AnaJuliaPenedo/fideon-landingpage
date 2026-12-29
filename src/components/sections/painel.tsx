"use client";

import { useState } from "react";
import { Phone } from "@/components/app/phone";
import { ClientsScreen, NotificationsScreen } from "@/components/app/screens";
import { Stamp } from "@/components/ui/stamp";
import { Reveal } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";

/**
 * Cada item da lista comanda as telas: passar o mouse (ou tocar) em
 * "Quem está perto do prêmio" filtra a lista de clientes; em "Aviso no
 * celular do cliente" a tela de notificações vem para a frente.
 */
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
    texto: "Lembre quem está sumido de que o prêmio está esperando.",
  },
];

export function Painel() {
  const [active, setActive] = useState(0);
  const front = active === 2 ? "notifications" : "clients";

  return (
    <section className="overflow-hidden bg-gray-25">
      <div className="mx-auto grid w-full max-w-6xl items-end gap-16 px-6 pt-24 lg:grid-cols-[480px_1fr] lg:gap-24 lg:pt-32">
        <Reveal className="lg:pb-32">
          <h2 className="type-h2">Saiba quem volta e quem sumiu</h2>
          <p className="mt-4 text-base leading-6 text-gray-600">
            O cartão de papel não conta nada. Na Fideon, cada visita vira informação para você
            chamar o cliente de volta.
          </p>
          <ul className="mt-8 flex flex-col gap-2">
            {itens.map((item, i) => {
              const on = active === i;
              return (
                <li key={item.titulo}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    className={`-mx-4 flex w-[calc(100%+32px)] gap-4 rounded-2xl p-4 text-left transition-[background-color,box-shadow] duration-300 ${on ? "bg-white shadow-elevation-1" : "hover:bg-white/60"}`}
                  >
                    <span className="relative size-8 shrink-0">
                      <Stamp state="empty" className="absolute inset-0 size-8" />
                      <Stamp className="absolute inset-0 size-8" animate delay={200 + i * 150} />
                    </span>
                    <span>
                      <span className="block text-base leading-6 font-bold">{item.titulo}</span>
                      <span className="mt-1 block text-base leading-6 text-gray-600">{item.texto}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>

        {/* Telas sangrando pela base da seção */}
        <Reveal className="relative mx-auto h-[480px] w-full max-w-[560px] sm:h-[560px]">
          <div
            className={`absolute top-0 left-0 animate-rise-far transition-[scale,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:left-6 ${front === "clients" ? "z-10" : "scale-95 opacity-60"}`}
          >
            <Tilt max={6}>
              <Phone label="Tela do app: lista de clientes com o progresso de cada um" className="w-[248px] sm:w-[288px]">
                <ClientsScreen filter={active === 1 ? "proximos" : "todos"} />
              </Phone>
            </Tilt>
          </div>
          <div
            className={`absolute top-16 right-0 animate-slide-in transition-[scale,opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [animation-delay:250ms] sm:top-20 ${front === "notifications" ? "z-10 -translate-x-6 sm:-translate-x-12" : "scale-95 opacity-60"}`}
          >
            <Tilt max={6}>
              <Phone label="Tela do app: notificações de clientes que atingiram a meta" className="w-[232px] sm:w-[280px]">
                <NotificationsScreen />
              </Phone>
            </Tilt>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
