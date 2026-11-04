import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta({
  title: "Video Editing Portfolio & Examples | The Editly Foundry Co.",
  description: "See video editing examples from The Editly Foundry: podcasts, reels, talking-head videos, UGC ads and SaaS motion graphics made to hold attention.",
  path: "/work",
});

export default function Layout({ children }) {
  return children;
}
