import { site } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-black/5 dark:border-white/10">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-10 text-sm opacity-60 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {site.name}</p>
        <p>CNPJ · contato@exemplo.com · Política de privacidade</p>
      </div>
    </footer>
  );
}
