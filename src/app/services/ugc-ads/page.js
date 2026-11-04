import ServiceLandingPage from "@/components/ServiceLandingPage";
import { servicePages } from "@/content/services";
import { contentMeta, getContent } from "@/lib/content";
import { fetchServiceWork } from "@/sanity/content";

const { type, serviceName, isPortrait, videoAspect } = servicePages["ugc-ads"];

export function generateMetadata() {
  return contentMeta(type, "/services/ugc-ads");
}

export default async function UgcAdsPage() {
  const [content, prices, pricing, work] = await Promise.all([
    getContent(type),
    getContent("pricesContent"),
    getContent("pagePricing"),
    fetchServiceWork("promo"),
  ]);

  return (
    <ServiceLandingPage
      content={content}
      prices={prices.singleProjects.ugcAds}
      priceLabels={pricing.servicePages}
      work={work}
      serviceName={serviceName}
      isPortrait={isPortrait}
      videoAspect={videoAspect}
      fallbackVideo={process.env.NEXT_PUBLIC_UGC_VIDEO_URL || process.env.NEXT_PUBLIC_SERVICE_INTRO_VIDEO_URL || ""}
    />
  );
}
