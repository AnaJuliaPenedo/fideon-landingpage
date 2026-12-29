import { Hero } from "@/components/sections/hero";
import { ComoFunciona } from "@/components/sections/como-funciona";
import { Painel } from "@/components/sections/painel";
import { ParaQuem } from "@/components/sections/para-quem";
import { Vantagens } from "@/components/sections/vantagens";
import { Faq } from "@/components/sections/faq";
import { CtaFinal } from "@/components/sections/cta-final";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <ComoFunciona />
        <Painel />
        <ParaQuem />
        <Vantagens />
        <Faq />
        <CtaFinal />
      </main>
      <Footer />
    </>
  );
}
