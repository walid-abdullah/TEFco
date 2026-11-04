import { contentMeta, getContent } from "@/lib/content";
import CareerClient from "./CareerClient";

export function generateMetadata() {
  return contentMeta("pageCareer", "/career");
}

export default async function Page() {
  return <CareerClient content={await getContent("pageCareer")} />;
}
