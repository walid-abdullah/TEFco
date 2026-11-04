import { contentMeta, getContent } from "@/lib/content";
import BookCallClient from "./BookCallClient";

export function generateMetadata() {
  return contentMeta("pageBookCall", "/book-a-call");
}

export default async function BookACallPage() {
  return <BookCallClient content={await getContent("pageBookCall")} />;
}
