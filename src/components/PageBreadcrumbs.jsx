"use client";

import JsonLd from "./JsonLd";
import { useSitePath } from "@/lib/useSitePath";
import { SITE_URL } from "@/lib/site";

const NAMES = {
  "reels-shorts": "Reels & Shorts",
  "talking-head": "Talking Head",
  "ugc-ads": "UGC Ads",
  "book-a-call": "Book a Call",
  blogs: "Blog",
  "video-editing-agency-vs-freelancer": "Agency vs Freelancer",
  career: "Careers",
};
// Segments with no page of their own stay out of the trail.
const NO_PAGE = new Set(["legal"]);

const nameOf = (segment) =>
  NAMES[segment] || segment.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

// One trail per page, built from its address.
export default function PageBreadcrumbs() {
  const pathname = useSitePath();
  const segments = (pathname || "/").split("/").filter(Boolean);
  if (segments.length === 0) return null;

  const trail = [{ name: "Home", url: SITE_URL }];
  segments.forEach((segment, index) => {
    if (NO_PAGE.has(segment)) return;
    trail.push({ name: nameOf(segment), url: `${SITE_URL}/${segments.slice(0, index + 1).join("/")}` });
  });

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: trail.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: item.url,
        })),
      }}
    />
  );
}
