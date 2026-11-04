import ServiceLandingPage from "@/components/ServiceLandingPage";
import { servicePages } from "@/content/services";
import { contentMeta, getContent } from "@/lib/content";
import { fetchServiceWork } from "@/sanity/content";

const { type, serviceName, isPortrait, videoAspect } = servicePages["motion-graphics"];

export function generateMetadata() {
  return contentMeta(type, "/services/motion-graphics");
}

export default async function MotionGraphicsPage() {
  const [content, prices, pricing, work] = await Promise.all([
    getContent(type),
    getContent("pricesContent"),
    getContent("pagePricing"),
    fetchServiceWork("saas"),
  ]);

  return (
    <ServiceLandingPage
      content={content}
      prices={prices.singleProjects.motionGraphics}
      priceLabels={pricing.servicePages}
      work={work}
      serviceName={serviceName}
      isPortrait={isPortrait}
      videoAspect={videoAspect}
      fallbackVideo={process.env.NEXT_PUBLIC_SAAS_MOTION_VIDEO_URL || process.env.NEXT_PUBLIC_SERVICE_INTRO_VIDEO_URL || ""}
    />
  );
}
