import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta({
  title: "Book a Call With a Video Editing Agency | Editly Foundry",
  description: "Pick a time to talk with founder Walid Abdullah. No commitment: we look at your videos and talk through what to do next.",
  path: "/book-a-call",
});

export default function Layout({ children }) {
  return children;
}
