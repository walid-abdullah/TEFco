"use client";

import { useState } from "react";
import Link from "next/link";
import FAQSchema from "@/components/FAQSchema";
import JsonLd from "@/components/JsonLd";
import ProjectPlayer from "@/components/ProjectPlayer";
import ServicePricing from "@/components/ServicePricing";
import WorkflowExplainerVideo from "@/components/WorkflowExplainerVideo";
import { SITE_URL } from "@/lib/site";
import { useSitePath } from "@/lib/useSitePath";

const AREA_SERVED = ["North America", "United Kingdom", "Europe", "South America"];

export default function ServiceLandingPage({ content, prices, priceLabels, work = [], serviceName, isPortrait, videoAspect, fallbackVideo }) {
  const pathname = useSitePath();
  const [selectedVideo, setSelectedVideo] = useState(null);
  const { hero, video, approach, deliverables, process: howItRuns, guide, faq } = content;
  const videoUrl = video.introVideoUrl || fallbackVideo;
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: hero.eyebrow,
    serviceType: "Video editing",
    description: hero.text,
    url: `${SITE_URL}${pathname}`,
    areaServed: AREA_SERVED,
    provider: { "@type": "Organization", name: "The Editly Foundry Co.", url: SITE_URL },
  };
  const bookingHref = `/book-a-call?service=${encodeURIComponent(serviceName)}`;

  return (
    <main className="sg-page">
      <JsonLd data={serviceLd} />
      <FAQSchema faqs={faq.questions} />
      <section className="sg-phero hero-ink on-ink">
        <div className="container">
          <h1>
          <span className="section-subtitle">{hero.eyebrow}</span>
          {hero.title}</h1>
          <div className="sg-phero-foot">
            <div>
              <p className="sg-phero-lead">{hero.statement}</p>
              <p>{hero.text}</p>
            </div>
            <div className="sg-phero-actions">
              <Link href={bookingHref} className="btn btn-primary">{hero.primaryCta} <span aria-hidden="true">→</span></Link>
              <Link href="/work" className="sg-link">{hero.secondaryCta} <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <div className="sg-stat-row">
            {hero.numbers.map(({ value, label }) => (
              <div key={label}><strong>{value}</strong><span>{label}</span></div>
            ))}
          </div>
        </div>
      </section>

      {videoUrl && <section className={`sg-band sg-sv-video${isPortrait ? " is-portrait" : ""}`}>
        <div className="container">
          <div className="sg-sv-video-head">
            <span className="section-subtitle">{video.eyebrow}</span>
            <h2>{video.title} <span className="combination-font">{video.accent}</span></h2>
          </div>
          <WorkflowExplainerVideo
            videoUrl={videoUrl}
            posterUrl={video.poster}
            ariaLabel={`${hero.title} introduction`}
            aspectRatio={videoAspect}
          />
        </div>
      </section>}

      <section className="sg-band">
        <div className="container">
          <div className="home-foundry-section-head">
            <div>
              <span className="section-subtitle">{content.work.eyebrow}</span>
              <h2>{content.work.title} <span className="combination-font">{content.work.accent}</span></h2>
            </div>
            <Link href="/work" className="sg-link">{content.work.cta} <span aria-hidden="true">→</span></Link>
          </div>
          <div className={`sg-sv-work${isPortrait ? " is-portrait" : ""}`}>
            {work.map((item) => (
              <button type="button" key={item.id} onClick={() => setSelectedVideo(item)} aria-label={`Watch ${item.title}`} data-rise>
                <div className="sg-sv-work-media" style={{ backgroundImage: `url(${item.image})`, aspectRatio: item.ratio }}>
                  <span className="sg-play" aria-hidden="true">▶</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.client}</p>
              </button>
            ))}
            {/* Samples hold the place until this service has its own videos in Sanity. */}
            {work.length === 0 && content.work.samples.map((item) => (
              <Link href="/work" key={item.title} data-rise>
                <div className="sg-sv-work-media" style={{ backgroundImage: `url(${item.image})` }}>
                  <span className="sg-play" aria-hidden="true">▶</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.category}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sg-band band-ink on-ink sg-band-reveal">
        <div className="container">
          <span className="section-subtitle">{approach.eyebrow}</span>
          <h2 className="sg-narrow">{approach.title}</h2>
          <div className="sg-columns">
            {approach.points.map(({ title, text }, index) => (
              <article key={title} data-rise>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sg-band">
        <div className="container sg-split">
          <div>
            <span className="section-subtitle">{deliverables.eyebrow}</span>
            <h2>{deliverables.title}<br /><span className="combination-font">{deliverables.accent}</span></h2>
            <p className="sg-split-note">{deliverables.text}</p>
            <Link href={bookingHref} className="btn btn-primary">{deliverables.cta} <span aria-hidden="true">→</span></Link>
          </div>
          <ul className="sg-checklist">
            {deliverables.items.map((item) => <li key={item} data-rise>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="sg-band band-iris on-iris sg-band-reveal">
        <div className="container">
          <span className="section-subtitle">{howItRuns.eyebrow}</span>
          <h2>{howItRuns.title} <span className="combination-font">{howItRuns.accent}</span></h2>
          <ol className="sg-process">
            {howItRuns.steps.map((title, index) => (
              <li key={title} data-rise><span>{String(index + 1).padStart(2, "0")}</span><strong>{title}</strong></li>
            ))}
          </ol>
        </div>
      </section>

      <ServicePricing service={serviceName} prices={prices} labels={priceLabels} />

      <section className="sg-band">
        <div className="container">
          <span className="section-subtitle">{guide.eyebrow}</span>
          <h2 className="sg-narrow">{guide.title}</h2>
          <div className="sg-guide">
            {guide.sections.map(({ heading, paragraphs }) => (
              <article key={heading} data-rise>
                <h3>{heading}</h3>
                {paragraphs.map((text) => <p key={text}>{text}</p>)}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sg-faq">
        <div className="container sg-faq-grid">
          <div>
            <span className="section-subtitle">{faq.eyebrow}</span>
            <h2>{faq.title}<br /><span className="combination-font">{faq.accent}</span></h2>
          </div>
          <div className="sg-faq-list">
            {faq.questions.map(({ question, answer }) => (
              <details key={question}>
                <summary><span>{question}</span><i aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      {selectedVideo && <ProjectPlayer project={selectedVideo} onClose={() => setSelectedVideo(null)} />}
    </main>
  );
}
