"use client";

import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { Logo } from "@/components/brand/logo";

/** Menu que desce quando a pessoa rola para além do hero. */
export function StickyNav() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("lista");
    if (!hero) return;
    const io = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), {
      rootMargin: "-120px 0px 0px 0px",
    });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 top-0 z-50 border-b border-gray-100/80 bg-white/80 backdrop-blur-xl transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-8 px-6">
        <a href="#lista" aria-label="Fideon, voltar ao início" className="text-2xl">
          <Logo />
        </a>
        <nav aria-label="Seções" className="ml-auto hidden gap-8 text-base font-medium text-gray-600 md:flex">
          {site.nav.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#form-lista"
          className="ml-auto rounded-lg bg-brand-400 px-4 py-2 text-sm leading-6 font-bold text-white transition-[background-color,scale] hover:bg-brand-600 active:scale-[0.97] md:ml-0"
        >
          {site.cta.label}
        </a>
      </div>
    </div>
  );
}
