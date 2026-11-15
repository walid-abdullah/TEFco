import Link from "next/link";
import { notFound } from "next/navigation";
import BlogCard from "@/components/BlogCard";
import JsonLd from "@/components/JsonLd";
import { getContent } from "@/lib/content";
import { pageMeta } from "@/lib/pageMeta";
import { ORGANIZATION } from "@/lib/seoData";
import { SITE_URL } from "@/lib/site";
import { fetchBlogs } from "@/sanity/articles";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = (await fetchBlogs()).find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found | The Editly Foundry Co." };
  return pageMeta({
    title: article.googleTitle || article.title,
    description: article.googleDescription || article.excerpt,
    path: `/blogs/${slug}`,
    image: article.thumbnail,
  });
}

const isoDate = (text) => {
  const date = new Date(text);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString().slice(0, 10);
};

// "Phase 1 — Extraction: the text" reads better with its lead-in set in bold.
function Paragraph({ text }) {
  const match = text.match(/^([^:.]{3,70}):\s+(.+)$/s);
  if (!match) return <p>{text}</p>;
  return <p><strong>{match[1]}.</strong> {match[2]}</p>;
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const [articles, { labels }] = await Promise.all([fetchBlogs(), getContent("pageBlog")]);
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== slug).slice(0, 3);
  const url = `${SITE_URL}/blogs/${slug}`;
  const image = article.thumbnail.startsWith("http") ? article.thumbnail : `${SITE_URL}${article.thumbnail}`;

  return (
    <main className="sg-page sg-article">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: article.title,
          description: article.googleDescription || article.excerpt,
          image,
          datePublished: isoDate(article.publishedAt),
          author: { "@type": "Person", name: article.author, jobTitle: article.authorRole },
          publisher: { "@type": "Organization", name: ORGANIZATION.name, logo: { "@type": "ImageObject", url: ORGANIZATION.logo } },
          mainEntityOfPage: url,
        }}
      />

      <section className="sg-phero">
        <div className="container sg-article-head">
          <Link href="/blogs" className="sg-article-back"><span aria-hidden="true">←</span> {labels.backLink}</Link>
          <p className="sg-article-meta">{[article.category, article.publishedAt, article.readTime].filter(Boolean).join(" · ")}</p>
          <h1>{article.title}</h1>
          <p className="sg-article-lead">{article.excerpt}</p>
          {article.author && (
            <p className="sg-article-by">
              {labels.byLabel} <strong>{article.author}</strong>{article.authorRole ? `, ${article.authorRole}` : ""}
            </p>
          )}
        </div>
      </section>

      <div className="container">
        <figure className="sg-article-image"><img src={article.thumbnail} alt="" /></figure>
        <div className="sg-article-body">
          {article.content.map((paragraph, index) => <Paragraph key={index} text={paragraph} />)}
        </div>
      </div>

      <section className="sg-band">
        <div className="container">
          <div className="sg-article-cta on-ink">
            <div>
              <h2>{labels.ctaTitle}</h2>
              <p>{labels.ctaText}</p>
            </div>
            <Link href="/book-a-call" className="btn btn-primary">{labels.ctaButton} <span aria-hidden="true">→</span></Link>
          </div>

          {related.length > 0 && (
            <div className="sg-article-related">
              <h2>{labels.relatedTitle}</h2>
              <div className="sg-post-grid">
                {related.map((item) => <BlogCard key={item.slug} article={item} />)}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
