import { GLOBAL_META, ORGANIZATION } from './seoData';

// Title, description, canonical and share card for one page. Without its own share card,
// a page would inherit the homepage's title and address when its link is shared.
export function pageMeta({ title, description, path, image = GLOBAL_META.ogImage }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: 'website', locale: 'en_US', siteName: ORGANIZATION.name, images: [{ url: image }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
