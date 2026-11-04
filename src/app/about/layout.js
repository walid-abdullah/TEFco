import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta({
  title: "About Our Video Editing Agency | The Editly Foundry Co.",
  description: "Meet The Editly Foundry Co., a video editing agency founded by Walid Abdullah for founders, creators and SaaS teams in North America, the UK and Europe.",
  path: "/about",
});

export default function AboutLayout({ children }) {
  return children;
}
