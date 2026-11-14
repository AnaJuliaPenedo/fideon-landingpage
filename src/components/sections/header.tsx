import Link from "next/link";
import { site } from "@/config/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-background/80 backdrop-blur dark:border-white/10">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="font-semibold tracking-tight">
          {site.name}
        </Link>

        <nav className="hidden gap-8 text-sm sm:flex">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="opacity-70 transition-opacity hover:opacity-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={site.cta.href}
          className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
        >
          {site.cta.label}
        </a>
      </div>
    </header>
  );
}
