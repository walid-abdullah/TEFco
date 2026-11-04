import { BLOGS_DATA } from "@/lib/seoData";
import { caseStudies } from "@/data/caseStudies";
import { client, urlFor } from "./client";

const WORDS_PER_MINUTE = 200;
const CATEGORY_LABELS = { youtube: "YouTube Growth", reels: "Reels & Shorts", ugc: "Paid UGC & Ads", saas: "SaaS & Motion" };

const POST_QUERY = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc) { title, "slug": slug.current, publishedAt, mainImage, excerpt, body }`;
const CASE_QUERY = `*[_type == "caseStudy" && defined(slug.current)] | order(order asc) { clientName, category, headline, metricHighlight, videoUrl, thumbnail, problem, solution, results, "slug": slug.current }`;

async function fetchList(query) {
  try {
    return await client.fetch(query);
  } catch (error) {
    console.error("Sanity fetch failed:", error);
    return [];
  }
}

function toBlog(doc) {
  const text = (doc.body || []).flatMap((block) => (block.children || []).map((child) => child.text || "")).join(" ");
  const minutes = Math.max(1, Math.round(text.split(/\s+/).length / WORDS_PER_MINUTE));
  return {
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt || "",
    thumbnail: doc.mainImage?.asset ? urlFor(doc.mainImage).width(1400).auto("format").url() : "/Picture/square.jpg",
    category: "Article",
    readTime: `${minutes} min read`,
    publishedAt: doc.publishedAt ? new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(doc.publishedAt)) : "",
    author: "Walid Abdullah",
    authorRole: "Founder",
    authorAvatar: "/Picture/square.jpg",
    body: doc.body,
  };
}

function toCaseStudy(doc) {
  return {
    slug: doc.slug,
    client: doc.clientName,
    title: doc.headline,
    category: CATEGORY_LABELS[doc.category] || "Case study",
    description: doc.solution || doc.problem || "",
    metrics: doc.metricHighlight ? [{ label: "Result", value: doc.metricHighlight, icon: "fa-solid fa-chart-line" }] : [],
    videoUrl: doc.videoUrl,
    image: doc.thumbnail?.asset ? urlFor(doc.thumbnail).width(1600).auto("format").url() : "",
    problem: doc.problem,
    solution: doc.solution,
    results: doc.results || [],
  };
}

// Newest from Sanity first, then the articles written in the code.
export async function fetchBlogs() {
  const posts = (await fetchList(POST_QUERY)).map(toBlog);
  const known = new Set(posts.map((post) => post.slug));
  return [...posts, ...BLOGS_DATA.filter((post) => !known.has(post.slug))];
}

export async function fetchCaseStudies() {
  const added = (await fetchList(CASE_QUERY)).map(toCaseStudy);
  const known = new Set(added.map((study) => study.slug));
  return [...added, ...caseStudies.filter((study) => !known.has(study.slug))];
}
