import { BLOGS_DATA } from '@/lib/seoData';
import { SITE_URL } from '@/lib/site';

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

export default function sitemap() {
  return [
    ...PAGES.map(([path, priority]) => ({ url: `${SITE_URL}${path}`, priority })),
    ...BLOGS_DATA.map((blog) => ({ url: `${SITE_URL}/blogs/${blog.slug}`, priority: 0.7 })),
  ];
}
