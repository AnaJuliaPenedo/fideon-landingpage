"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

/**
 * Estado compartilhado do hero: o tipo de negócio escolhido no formulário
 * muda a prévia do app (nome da loja, cor do cartão, recompensa, cliente) e
 * cada toque no cartão carimba uma visita.
 */

export const businesses = {
  cafeteria: {
    label: "Cafeteria",
    emoji: "☕",
    store: "Café Central",
    reward: "1 café grátis",
    client: "Ana Paula Silva",
    initials: "AP",
    card: "bg-brand-500",
    noun: "cafeteria",
  },
  barbearia: {
    label: "Barbearia",
    emoji: "💈",
    store: "Barbearia do Zé",
    reward: "1 corte grátis",
    client: "Marcos Lima",
    initials: "ML",
    card: "bg-ink",
    noun: "barbearia",
  },
  salao: {
    label: "Salão",
    emoji: "💅",
    store: "Studio Bela",
    reward: "1 escova grátis",
    client: "Júlia Rocha",
    initials: "JR",
    card: "bg-support-purple",
    noun: "salão",
  },
  padaria: {
    label: "Padaria",
    emoji: "🥐",
    store: "Padaria Trigo Bom",
    reward: "1 café da manhã",
    client: "Renata Souza",
    initials: "RS",
    card: "bg-reward-700",
    noun: "padaria",
  },
  outro: {
    label: "Outro",
    emoji: "✨",
    store: "Seu negócio",
    reward: "1 brinde grátis",
    client: "Ana Paula Silva",
    initials: "AP",
    card: "bg-brand-800",
    noun: "negócio",
  },
} as const;

export type BusinessId = keyof typeof businesses;
export type Business = (typeof businesses)[BusinessId];

/** Selos que o cartão já tem quando a página abre (carimbados na entrada). */
export const INITIAL_VISITS = 6;
export const GOAL = 10;

type Ctx = {
  id: BusinessId;
  business: Business;
  setId: (id: BusinessId) => void;
  /** A pessoa já trocou o negócio pelo menos uma vez (a entrada lenta não se repete). */
  switched: boolean;
  visits: number;
  /** Quantas visitas foram carimbadas pela pessoa (0 = só a entrada automática). */
  stamped: number;
  /** Quantos cartões já foram completados: muda a cada recomeço. */
  round: number;
  stamp: () => void;
};

const BusinessContext = createContext<Ctx | null>(null);

export function BusinessProvider({ children }: { children: React.ReactNode }) {
  const [id, setIdState] = useState<BusinessId>("cafeteria");
  const [switched, setSwitched] = useState(false);
  const setId = useCallback((next: BusinessId) => {
    setIdState(next);
    setSwitched(true);
  }, []);
  const [progress, setProgress] = useState({ visits: INITIAL_VISITS, stamped: 0, round: 0 });

  const stamp = useCallback(() => {
    // Depois do prêmio, o próximo toque começa um cartão novo
    setProgress((p) =>
      p.visits >= GOAL
        ? { visits: 1, stamped: p.stamped + 1, round: p.round + 1 }
        : { ...p, visits: p.visits + 1, stamped: p.stamped + 1 },
    );
  }, []);

  const value = useMemo(
    () => ({ id, business: businesses[id], setId, switched, ...progress, stamp }),
    [id, setId, switched, progress, stamp],
  );
  return <BusinessContext value={value}>{children}</BusinessContext>;
}

export function useBusiness() {
  const ctx = useContext(BusinessContext);
  if (!ctx) throw new Error("useBusiness precisa estar dentro de <BusinessProvider>");
  return ctx;
}

/** Versão opcional: fora do hero, devolve null (o formulário do fim da página usa assim). */
export function useOptionalBusiness() {
  return useContext(BusinessContext);
}
