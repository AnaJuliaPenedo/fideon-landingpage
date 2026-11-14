export const site = {
  name: "Seu Produto",
  tagline: "a promessa principal em uma frase",
  description:
    "Descrição curta (até 155 caracteres) do que o produto faz e para quem. Usada no Google e nas prévias de link.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  cta: {
    label: "Começar agora",
    href: "#contato",
  },
  nav: [
    { label: "Benefícios", href: "#beneficios" },
    { label: "Como funciona", href: "#como-funciona" },
    { label: "Dúvidas", href: "#faq" },
  ],
  social: {
    instagram: "",
    linkedin: "",
    whatsapp: "",
  },
} as const;
