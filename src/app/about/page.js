import { contentMeta, getContent } from "@/lib/content";
import { client } from "@/sanity/client";
import AboutClient from "./AboutClient";

export function generateMetadata() {
  return contentMeta("pageAbout", "/about");
}

export default async function Page() {
  const savedVideo = await client.fetch(`*[_type == "homepage"][0].founderVideoUrl`).catch(() => null);

  return <AboutClient content={await getContent("pageAbout")} founderVideoUrl={savedVideo || process.env.NEXT_PUBLIC_FOUNDER_VIDEO_URL || ""} />;
}
