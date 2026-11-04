import WorkGallery from "@/components/WorkGallery";
import { contentMeta, getContent } from "@/lib/content";
import { client } from "@/sanity/client";
import { WORK_QUERY, toWorkProject } from "@/sanity/content";

export function generateMetadata() {
  return contentMeta("pageWork", "/work");
}

export default async function WorkPage() {
  let sanityProjects = [];
  try {
    sanityProjects = (await client.fetch(WORK_QUERY)).map(toWorkProject);
  } catch (error) {
    console.error("Work content fetch failed:", error);
  }
  return <WorkGallery sanityProjects={sanityProjects} content={await getContent("pageWork")} />;
}
