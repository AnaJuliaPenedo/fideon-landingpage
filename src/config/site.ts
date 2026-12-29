export const site = {
  name: "Fideon",
  tagline: "Seu cliente volta mais",
  description:
    "Cartão fidelidade digital para pequenos negócios. Crie seu programa em 2 minutos e veja quem voltou. Entre na lista de lançamento.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contactEmail: "oi@fideon.app",
  cta: {
    label: "Entrar na lista",
    href: "#lista",
  },
  nav: [
    { label: "Como funciona", href: "#como-funciona" },
    { label: "Para quem é", href: "#para-quem" },
    { label: "Perguntas", href: "#perguntas" },
  ],
  social: {
    instagram: "",
    linkedin: "",
    whatsapp: "",
  },
} as const;
