import Link from "next/link";
import { notFound } from "next/navigation";
import WorkflowExplainerVideo from "@/components/WorkflowExplainerVideo";
import { getContent } from "@/lib/content";
import { pageMeta } from "@/lib/pageMeta";
import { fetchCaseStudies } from "@/sanity/articles";

const MAX_DESCRIPTION = 155;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = (await fetchCaseStudies()).find((item) => item.slug === slug);
  if (!study) return { title: "Case Study Not Found" };
  const description = study.description.length > MAX_DESCRIPTION
    ? `${study.description.slice(0, MAX_DESCRIPTION - 3).replace(/\s+\S*$/, "")}...`
    : study.description;
  return pageMeta({ title: study.googleTitle || study.title, description, path: `/case-studies/${slug}`, image: study.image || undefined });
}

// Reads like an article: the facts in a narrow column on the left, the story on the right.
export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const [studies, { labels }] = await Promise.all([fetchCaseStudies(), getContent("pageCaseStudies")]);
  const index = studies.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const study = studies[index];
  const next = studies.length > 1 ? studies[(index + 1) % studies.length] : null;
  const sections = study.storySections.filter((section) => section.heading || section.text);
  const numbers = study.numbers.filter((number) => number.value);
  const facts = [
    [labels.clientLabel, study.client],
    [labels.serviceLabel, study.category],
    [labels.deliveredTitle, study.deliverables],
    [labels.turnaroundTitle, study.turnaround],
  ].filter(([, value]) => value);

  return (
    <main className="sg-page sg-case">
      <section className="sg-phero hero-ink on-ink">
        <div className="container">
          <span className="section-subtitle">{labels.storyEyebrow}</span>
          <h1>{study.title}</h1>
          <div className="sg-phero-foot"><p>{study.storyIntro || study.description}</p></div>
        </div>
      </section>

      <section className="sg-band">
        <div className="container sg-case-layout">
          <aside className="sg-case-facts">
            <dl>
              {facts.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </aside>

          <div className="sg-case-story">
            {numbers.length > 0 && (
              <div className="sg-case-results">
                <h2>{labels.resultsTitle}</h2>
                <dl>
                  {numbers.map((number) => (
                    <div key={number.label}><dt>{number.label}</dt><dd>{number.value}</dd></div>
                  ))}
                </dl>
              </div>
            )}

            {study.showVideoUrl && (
              <div className="sg-case-video">
                <WorkflowExplainerVideo videoUrl={study.showVideoUrl} posterUrl={study.image} ariaLabel={study.title} aspectRatio="16 / 9" />
              </div>
            )}

            <div className="sg-case-text">
              {study.storyIntro && <p>{study.description}</p>}
              {sections.map((section) => (
                <div key={section.heading || section.text}>
                  {section.heading && <h2>{section.heading.replace(/^\d+\.\s*/, "")}</h2>}
                  {section.text && <p>{section.text}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sg-band sg-case-end">
        <div className="container">
          <div className="sg-article-cta on-ink">
            <div>
              <h2>{labels.ctaTitle}</h2>
              <p>{labels.ctaText}</p>
            </div>
            <Link href="/book-a-call" className="btn btn-primary">{labels.storyBook} <span aria-hidden="true">→</span></Link>
          </div>
          <nav className="sg-case-next" aria-label={labels.nextLabel}>
            {next && (
              <Link href={`/case-studies/${next.slug}`}>
                <small>{labels.nextLabel}</small>
                <strong>{next.title}</strong>
              </Link>
            )}
            <Link href="/case-studies" className="sg-link">{labels.storyAll} <span aria-hidden="true">→</span></Link>
          </nav>
        </div>
      </section>
    </main>
  );
}
