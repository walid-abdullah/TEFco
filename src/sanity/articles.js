import { getContent } from "@/lib/content";

// A list item only becomes a page once it has an address.
export async function fetchBlogs() {
  const { posts } = await getContent("pageBlog");
  return posts.filter((post) => post.address).map((post) => ({
    ...post,
    slug: post.address,
    excerpt: post.summary,
    thumbnail: post.image || "/Picture/square.jpg",
    publishedAt: post.publishedDate,
    authorAvatar: post.authorPhoto || "/Picture/square.jpg",
    content: post.paragraphs,
  }));
}

const NUMBER_ICONS = ["fa-solid fa-eye", "fa-solid fa-chart-line", "fa-solid fa-dollar-sign"];

export async function fetchCaseStudies() {
  const { studies } = await getContent("pageCaseStudies");
  return studies.filter((study) => study.address).map((study) => ({
    ...study,
    slug: study.address,
    metrics: study.numbers.map((number, index) => ({ ...number, icon: NUMBER_ICONS[index % NUMBER_ICONS.length] })),
  }));
}
