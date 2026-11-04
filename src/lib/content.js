import { cache } from "react";
import { contentDocs } from "@/content";
import { mergeContent } from "@/content/engine";
import { pageMeta } from "@/lib/pageMeta";
import { client, urlFor } from "@/sanity/client";

const imageUrl = (source) => urlFor(source).auto("format").url();

// What a page should show: the Admin's published values, over the text in the code.
// If Sanity cannot be reached, the site still shows the text in the code.
export const getContent = cache(async (type) => {
  const { defaults } = contentDocs[type];
  try {
    return mergeContent(defaults, await client.fetch(`*[_id == $id][0]`, { id: type }), imageUrl);
  } catch (error) {
    console.error(`Could not load ${type}:`, error);
    return defaults;
  }
});

export async function contentMeta(type, path) {
  const [{ seo }, site] = await Promise.all([getContent(type), getContent("siteContent")]);
  return pageMeta({ title: seo.title, description: seo.description, path, image: site.logos.shareImage });
}
