import Link from "next/link";

// The picture stays clean: category and date sit under it, never on top of it.
export default function BlogCard({ article, featured = false }) {
  return (
    <Link href={`/blogs/${article.slug}`} className={`sg-post-card${featured ? " is-featured" : ""}`}>
      <span className="sg-post-card-media">
        <img src={article.thumbnail} alt="" loading={featured ? "eager" : "lazy"} />
      </span>
      <span className="sg-post-card-copy">
        <small>{[article.category, article.publishedAt].filter(Boolean).join(" · ")}</small>
        <strong>{article.title}</strong>
        <span>{article.excerpt}</span>
      </span>
    </Link>
  );
}
