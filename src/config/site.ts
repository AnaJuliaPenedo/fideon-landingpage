/**
 * Endereço público do site, usado em metadados, sitemap e prévia de links.
 * 1. NEXT_PUBLIC_SITE_URL, quando houver domínio próprio (ex.: https://fideon.com.br)
 * 2. o domínio de produção que a Vercel define sozinha (ex.: fideon-landingpage.vercel.app)
 * 3. localhost, no desenvolvimento
 */
function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const site = {
  name: "Fideon",
  tagline: "Seu cliente volta mais",
  description:
    "Cartão fidelidade digital para pequenos negócios. Crie seu programa em 2 minutos e veja quem voltou. Entre na lista de lançamento.",
  url: siteUrl(),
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
