import BlogCard from "@/components/BlogCard";
import { contentMeta, getContent } from "@/lib/content";
import { fetchBlogs } from "@/sanity/articles";

export function generateMetadata() {
  return contentMeta("pageBlog", "/blogs");
}

export default async function BlogsPage() {
  const [articles, { hero }] = await Promise.all([fetchBlogs(), getContent("pageBlog")]);
  const [latest, ...rest] = articles;

  return (
    <main className="sg-page">
      <section className="sg-phero">
        <div className="container">
          <span className="section-subtitle">{hero.eyebrow}</span>
          <h1>{hero.title} <span className="combination-font">{hero.accent}</span></h1>
          <div className="sg-phero-foot"><p>{hero.text}</p></div>
        </div>
      </section>

      <section className="sg-band sg-posts">
        <div className="container">
          {latest && <BlogCard article={latest} featured />}
          {rest.length > 0 && (
            <div className="sg-post-grid">
              {rest.map((article) => <BlogCard key={article.slug} article={article} />)}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
