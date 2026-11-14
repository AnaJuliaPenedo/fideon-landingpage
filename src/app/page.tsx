import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Beneficios } from "@/components/sections/beneficios";
import { ComoFunciona } from "@/components/sections/como-funciona";
import { Faq } from "@/components/sections/faq";
import { CtaFinal } from "@/components/sections/cta-final";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Beneficios />
        <ComoFunciona />
        <Faq />
        <CtaFinal />
      </main>
      <Footer />
    </>
  );
}
