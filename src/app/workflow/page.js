import { contentMeta, getContent } from "@/lib/content";
import WorkflowClient from "./WorkflowClient";

export function generateMetadata() {
  return contentMeta("pageWorkflow", "/workflow");
}

export default async function Page() {
  return <WorkflowClient content={await getContent("pageWorkflow")} />;
}
