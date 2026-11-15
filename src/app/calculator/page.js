import { contentMeta, getContent } from "@/lib/content";
import CalculatorClient from "./CalculatorClient";

export function generateMetadata() {
  return contentMeta("pageCalculator", "/calculator");
}

export default async function Page() {
  const [content, prices] = await Promise.all([getContent("pageCalculator"), getContent("pricesContent")]);
  return <CalculatorClient content={content} prices={prices} />;
}
