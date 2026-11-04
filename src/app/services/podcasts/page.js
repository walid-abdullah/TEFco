import ServiceLandingPage from "@/components/ServiceLandingPage";
import { servicePages } from "@/content/services";
import { contentMeta, getContent } from "@/lib/content";
import { fetchServiceWork } from "@/sanity/content";

const { type, serviceName, isPortrait, videoAspect } = servicePages["podcasts"];

export function generateMetadata() {
  return contentMeta(type, "/services/podcasts");
}

export default async function PodcastsPage() {
  const [content, prices, pricing, work] = await Promise.all([
    getContent(type),
    getContent("pricesContent"),
    getContent("pagePricing"),
    fetchServiceWork("podcast"),
  ]);

  return (
    <ServiceLandingPage
      content={content}
      prices={prices.singleProjects.podcast}
      priceLabels={pricing.servicePages}
      work={work}
      serviceName={serviceName}
      isPortrait={isPortrait}
      videoAspect={videoAspect}
      fallbackVideo={process.env.NEXT_PUBLIC_PODCAST_VIDEO_URL || process.env.NEXT_PUBLIC_SERVICE_INTRO_VIDEO_URL || ""}
    />
  );
}
