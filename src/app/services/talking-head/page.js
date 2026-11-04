import ServiceLandingPage from "@/components/ServiceLandingPage";
import { servicePages } from "@/content/services";
import { contentMeta, getContent } from "@/lib/content";
import { fetchServiceWork } from "@/sanity/content";

const { type, serviceName, isPortrait, videoAspect } = servicePages["talking-head"];

export function generateMetadata() {
  return contentMeta(type, "/services/talking-head");
}

export default async function TalkingHeadPage() {
  const [content, prices, pricing, work] = await Promise.all([
    getContent(type),
    getContent("pricesContent"),
    getContent("pagePricing"),
    fetchServiceWork("talking-head"),
  ]);

  return (
    <ServiceLandingPage
      content={content}
      prices={prices.singleProjects.talkingHead}
      priceLabels={pricing.servicePages}
      work={work}
      serviceName={serviceName}
      isPortrait={isPortrait}
      videoAspect={videoAspect}
      fallbackVideo={process.env.NEXT_PUBLIC_TALKING_HEAD_VIDEO_URL || process.env.NEXT_PUBLIC_SERVICE_INTRO_VIDEO_URL || ""}
    />
  );
}
