import Link from "next/link";
import { notFound } from "next/navigation";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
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

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const [studies, { labels }] = await Promise.all([fetchCaseStudies(), getContent("pageCaseStudies")]);
  const index = studies.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const study = studies[index];
  const sections = study.storySections.filter((section) => section.heading);

  return (
    <main className="sg-page sg-case">
      <section className="sg-phero hero-ink on-ink">
        <div className="container">
          <h1>
            <span className="section-subtitle">{labels.storyEyebrow}: {study.client}</span>
            {study.title}
          </h1>
          <div className="sg-phero-foot"><p>{study.storyIntro || study.description}</p></div>
        </div>
      </section>
      <section className="sg-band">
        <div className="container">
          {study.numbers.length > 0 && (
            <div className="sg-case-metrics">
              {study.numbers.map((number) => (
                <div key={number.label}><strong>{number.value}</strong><span>{number.label}</span></div>
              ))}
            </div>
          )}
          {study.showVideoUrl && <WorkflowExplainerVideo videoUrl={study.showVideoUrl} posterUrl={study.image} ariaLabel={study.title} aspectRatio="16 / 9" />}
          {!study.showVideoUrl && index === 0 && <BeforeAfterSlider />}
          <div className="sg-guide">
            {study.storyIntro && <article><p>{study.description}</p></article>}
            {sections.map((section) => <article key={section.heading}><h2>{section.heading}</h2><p>{section.text}</p></article>)}
            {study.deliverables && <article><h2>{labels.deliveredTitle}</h2><p>{study.deliverables}</p></article>}
            {study.turnaround && <article><h2>{labels.turnaroundTitle}</h2><p>{study.turnaround}</p></article>}
          </div>
          <div className="sg-case-actions">
            <Link href="/book-a-call" className="btn btn-primary">{labels.storyBook} <span aria-hidden="true">→</span></Link>
            <Link href="/case-studies" className="sg-link">{labels.storyAll} <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
