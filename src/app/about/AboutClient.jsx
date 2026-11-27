"use client";

import Link from "next/link";
import Image from "next/image";
import WorkflowExplainerVideo from "@/components/WorkflowExplainerVideo";
import LogoMarquee from "@/components/LogoMarquee";
import { useClientLogos } from "@/lib/useClientLogos";

export default function AboutClient({ content, founderVideoUrl }) {
  const { hero, pointOfView, beliefs, process: howItRuns, founder, founderVideo, team, capabilities, locations, faq } = content;
  const aboutStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "AboutPage", name: "About The Editly Foundry", description: content.seo.description, url: "/about" },
      {
        "@type": "FAQPage",
        mainEntity: faq.questions.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
  const logos = useClientLogos();

  return (
    <main className="sg-page">
      <section className="sg-phero sg-ab-hero">
        <div className="container">
          <h1>
          <span className="section-subtitle">{hero.eyebrow}</span>
          {hero.title} <span className="combination-font">{hero.accent}</span></h1>
          <div className="sg-phero-foot">
            <p>{hero.text}</p>
            <div className="sg-phero-actions">
              <Link href="/work" className="btn btn-primary">{hero.primaryCta} <span aria-hidden="true">→</span></Link>
              <Link href="/book-a-call" className="sg-link">{hero.secondaryCta} <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sg-ab-names band-ink on-ink" aria-label="Selected clients">
        <LogoMarquee logos={logos} />
      </section>

      <section className="sg-band">
        <div className="container">
          <span className="section-subtitle">{pointOfView.eyebrow}</span>
          <p className="sg-manifesto">{pointOfView.statement} <span className="combination-font">{pointOfView.accent}</span>{pointOfView.ending}</p>
          <div className="sg-ab-metrics">
            {pointOfView.numbers.map((number) => <div key={number.label} data-rise><strong>{number.value}</strong><span>{number.label}</span></div>)}
          </div>
        </div>
      </section>

      <section className="sg-band">
        <div className="container sg-split">
          <div>
            <span className="section-subtitle">{beliefs.eyebrow}</span>
            <h2>{beliefs.title}<br /><span className="combination-font">{beliefs.accent}</span></h2>
            <p className="sg-split-note">{beliefs.text}</p>
          </div>
          <div className="sg-lines">
            {beliefs.items.map((item) => (
              <div key={item.title} data-rise><h3>{item.title}</h3><p>{item.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sg-band band-ink on-ink sg-band-reveal">
        <div className="container">
          <div className="home-foundry-section-head">
            <div>
              <span className="section-subtitle">{howItRuns.eyebrow}</span>
              <h2>{howItRuns.title}<br /><span className="combination-font">{howItRuns.accent}</span></h2>
            </div>
            <Link href="/workflow" className="sg-link">{howItRuns.cta} <span aria-hidden="true">→</span></Link>
          </div>
          <div className="sg-columns is-four">
            {howItRuns.steps.map((step, index) => (
              <article key={step.title} data-rise>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sg-band">
        <div className="container sg-ab-founder">
        <div className="sg-ab-founder-img">
          <Image src={founder.photo} alt={founder.photoDescription} loading="lazy" width="1000" height="1000" />
        </div>
        <div className="sg-ab-founder-copy">
          <span className="section-subtitle">{founder.eyebrow}</span>
          <h2>{founder.title} <span className="combination-font">{founder.accent}</span></h2>
          {founder.paragraphs.map((text) => <p key={text}>{text}</p>)}
          <div className="sg-ab-sign">
            <strong>{founder.name}</strong>
            <span>{founder.role}</span>
          </div>
          <div className="sg-cn-socials is-dark">
            <a href="https://www.walidabdullah.me/" target="_blank" rel="noopener">walidabdullah.me</a>
            <a href="https://www.linkedin.com/in/walid-abdullah/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://www.instagram.com/theeditly_foundry/" target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </div>
        </div>
      </section>

      {founderVideoUrl && (
        <section className="sg-band sg-ab-video">
          <div className="container">
            <div className="sg-ab-video-head">
              <span className="section-subtitle">{founderVideo.eyebrow}</span>
              <h2>{founderVideo.title} <span className="combination-font">{founderVideo.accent}</span></h2>
            </div>
            <WorkflowExplainerVideo
              videoUrl={founderVideoUrl}
              posterUrl={founder.photo}
              ariaLabel="Walid Abdullah explains the Editly Foundry system"
            />
          </div>
        </section>
      )}

      <section className="sg-band">
        <div className="container">
          <div className="home-foundry-section-head">
            <div>
              <span className="section-subtitle">{team.eyebrow}</span>
              <h2>{team.title}<br /><span className="combination-font">{team.accent}</span></h2>
            </div>
          </div>
          <div className="sg-ab-team">
            {team.members.map((member) => (
              <article key={member.name} data-rise>
                {member.photo
                  ? <img className="sg-ab-initials" src={member.photo} alt="" loading="lazy" />
                  : <div className="sg-ab-initials" aria-hidden="true">{member.name.split(" ").map((word) => word[0]).join("").slice(0, 2)}</div>}
                <h3>{member.name}</h3>
                <em>{member.role}</em>
                <p>{member.focus}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sg-band band-iris on-iris sg-band-reveal">
        <div className="container sg-split">
          <div>
            <span className="section-subtitle">{capabilities.eyebrow}</span>
            <h2>{capabilities.title} <span className="combination-font">{capabilities.accent}</span></h2>
          </div>
          <ul className="sg-checklist">
            {capabilities.items.map((capability) => <li key={capability} data-rise>{capability}</li>)}
          </ul>
        </div>
      </section>

      <section className="sg-band">
        <div className="container">
          <span className="section-subtitle">{locations.eyebrow}</span>
          <h2>{locations.title} <span className="combination-font">{locations.accent}</span></h2>
          <div className="sg-columns">
            {locations.places.map((hub) => (
              <article key={hub.city} data-rise>
                <span>{hub.country}</span>
                <h3>{hub.city}</h3>
                <p>{hub.text}</p>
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
            {faq.questions.map((item) => (
              <details key={item.question}>
                <summary><span>{item.question}</span><i aria-hidden="true" /></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutStructuredData) }}
      />
    </main>
  );
}
