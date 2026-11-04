import { contentMeta, getContent } from "@/lib/content";
import CalculatorClient from "./CalculatorClient";

export function generateMetadata() {
  return contentMeta("pageCalculator", "/calculator");
}

export default async function Page() {
  return <CalculatorClient content={await getContent("pageCalculator")} />;
}
