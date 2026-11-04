import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta({
  title: "Video Editing Services: Reels, Podcasts, Ads | Editly Foundry",
  description: "Professional video editing services for brands in the US, UK and Europe: reels and shorts, podcasts, talking-head videos, UGC ads and motion graphics.",
  path: "/services",
});

export default function ServicesLayout({ children }) {
  return children;
}
