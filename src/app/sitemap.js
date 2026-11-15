import { SITE_URL } from '@/lib/site';
import { fetchBlogs, fetchCaseStudies } from '@/sanity/articles';

// New posts and case studies from Sanity join the sitemap within the hour.
export const revalidate = 3600;

const PAGES = [
  ['', 1],
  ['/services', 0.95],
  ['/services/reels-shorts', 0.9],
  ['/services/podcasts', 0.9],
  ['/services/talking-head', 0.9],
  ['/services/ugc-ads', 0.9],
  ['/services/motion-graphics', 0.9],
  ['/work', 0.9],
  ['/pricing', 0.9],
  ['/book-a-call', 0.9],
  ['/video-editing-agency-vs-freelancer', 0.85],
  ['/case-studies', 0.8],
  ['/workflow', 0.8],
  ['/calculator', 0.8],
  ['/about', 0.8],
  ['/contact', 0.8],
  ['/blogs', 0.8],
  ['/career', 0.5],
  ['/brand-assets', 0.4],
  ['/legal/terms', 0.2],
  ['/legal/privacy-policy', 0.2],
];

// Only articles carry a date: it is the one the Admin shows, so Google is never told a page changed when it did not.
const published = (text) => {
  const date = new Date(text);
  return Number.isNaN(date.getTime()) ? {} : { lastModified: date };
};

export default async function sitemap() {
  const [blogs, studies] = await Promise.all([fetchBlogs(), fetchCaseStudies()]);
  return [
    ...PAGES.map(([path, priority]) => ({ url: `${SITE_URL}${path}`, priority })),
    ...studies.map((study) => ({ url: `${SITE_URL}/case-studies/${study.slug}`, priority: 0.75 })),
    ...blogs.map((blog) => ({ url: `${SITE_URL}/blogs/${blog.slug}`, priority: 0.7, ...published(blog.publishedAt) })),
  ];
}
