import Link from "next/link";
import { contentMeta, getContent } from "@/lib/content";
import { fetchCaseStudies } from "@/sanity/articles";

export function generateMetadata() {
  return contentMeta("pageCaseStudies", "/case-studies");
}

// A plain index: who the client was, what the project was, and a way into the story.
// Numbers wait for the story page, so the list reads calmly.
export default async function CaseStudiesPage() {
  const [studies, { hero, labels }] = await Promise.all([fetchCaseStudies(), getContent("pageCaseStudies")]);

  return (
    <main className="sg-page">
      <section className="sg-phero hero-ink on-ink">
        <div className="container">
          <span className="section-subtitle">{hero.eyebrow}</span>
          <h1>{hero.title} <span className="combination-font">{hero.accent}</span></h1>
          <div className="sg-phero-foot"><p>{hero.text}</p></div>
        </div>
      </section>

      <section className="sg-band">
        <div className="container">
          <ol className="sg-cases">
            {studies.map((study, index) => (
              <li key={study.slug}>
                <Link href={`/case-studies/${study.slug}`} className={`sg-case-row${study.image ? " has-image" : ""}`}>
                  <span className="sg-case-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="sg-case-copy">
                    <small>{[study.client, study.category].filter(Boolean).join(" · ")}</small>
                    <strong>{study.title}</strong>
                    <span>{study.description}</span>
                    <b>{labels.readButton} <i aria-hidden="true">→</i></b>
                  </span>
                  {study.image && <span className="sg-case-thumb"><img src={study.image} alt="" loading="lazy" /></span>}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
