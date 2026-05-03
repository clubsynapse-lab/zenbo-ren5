import Hero from "@/components/lp/Hero";
import Problem from "@/components/lp/Problem";
import ServiceOverview from "@/components/lp/ServiceOverview";
import Features from "@/components/lp/Features";
import Flow from "@/components/lp/Flow";
import FAQ from "@/components/lp/FAQ";
import CTA from "@/components/lp/CTA";
import Footer from "@/components/lp/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Problem />
      <ServiceOverview />
      <Features />
      <Flow />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
