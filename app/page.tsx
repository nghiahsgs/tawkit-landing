import type { Metadata } from "next";
import { NavBar } from "@/components/nav-bar";
import { Hero } from "@/components/hero";
import { Ticker } from "@/components/ticker";
import { SectionDemo } from "@/components/section-demo";
import { SectionFeatures } from "@/components/section-features";
import { SectionPricing } from "@/components/section-pricing";
import { SectionFaq } from "@/components/section-faq";
import { SectionLead } from "@/components/section-lead";
import { SiteFooter } from "@/components/site-footer";
import { copy } from "@/lib/copy/vi";

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        {/* Ticker wraps Hero→Demo — overflow-hidden handles bleed */}
        <div className="overflow-hidden my-8">
          <Ticker />
        </div>
        <SectionDemo />
        <SectionFeatures />
        <SectionPricing />
        <SectionFaq />
        <SectionLead />
      </main>
      <SiteFooter />
    </>
  );
}
