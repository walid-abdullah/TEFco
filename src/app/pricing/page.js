import DesignMonksContact from "@/components/DesignMonksContact";
import HowItWorks from "@/components/HowItWorks";
import PricingFaq from "@/components/PricingFaq";
import PricingSection from "@/components/PricingSection";
import { contentMeta, getContent } from "@/lib/content";

export function generateMetadata() {
  return contentMeta("pagePricing", "/pricing");
}

export default async function PricingPage() {
  const [content, prices, home] = await Promise.all([getContent("pagePricing"), getContent("pricesContent"), getContent("pageHome")]);

  return (
    <main className="pricing-page-full">
      <PricingSection content={content} prices={prices} />
      <HowItWorks content={home.howItWorks} />
      <PricingFaq content={content.faq} />
      <DesignMonksContact content={home.contactForm} />
    </main>
  );
}
