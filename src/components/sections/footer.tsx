import { site } from "@/config/site";
import { Logo } from "@/components/brand/logo";

export function Footer() {
  const links = [
    site.social.instagram && { label: "Instagram", href: site.social.instagram },
    { label: "Política de privacidade", href: "/privacidade" }, // ⚠ criar a página antes de publicar
    { label: "Contato", href: `mailto:${site.contactEmail}` },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer className="bg-ink text-gray-400">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-col gap-6 border-t border-gray-800 py-10 text-sm leading-6 sm:flex-row sm:items-center">
          <Logo tone="white" className="text-xl" />
          <nav aria-label="Rodapé" className="flex flex-wrap gap-x-8 gap-y-2 sm:ml-auto">
            {links.map((l) => (
              <a key={l.label} href={l.href} className="transition-colors hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
          <p>© 2026 {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
