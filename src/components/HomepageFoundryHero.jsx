import Link from "next/link";
import LogoMarquee from "./LogoMarquee";
import WorkflowExplainerVideo from "./WorkflowExplainerVideo";

export default function HomepageFoundryHero({ videoUrl, posterUrl, logos = [], content }) {
  const finalVideoUrl = videoUrl || process.env.NEXT_PUBLIC_FOUNDER_VIDEO_URL || process.env.NEXT_PUBLIC_HOME_SHOWREEL_URL || "";
  const finalPosterUrl = posterUrl || "/Picture/square.jpg";

  return (
    <div className="sg-group is-first on-ink hero-beam">
      <section className="sg-hero">
        <div className="container home-foundry-hero-copy">
          <h1>
          <span className="section-subtitle">{content.eyebrow}</span>
          {content.title}<br /><span className="combination-font">{content.accent}</span></h1>
          <div className="sg-hero-foot">
            <p>{content.text}</p>
            <div className="home-foundry-hero-actions">
              <Link href="/work" className="btn btn-primary">{content.primaryCta} <span aria-hidden="true">→</span></Link>
              <Link href="/book-a-call" className="sg-link">{content.secondaryCta} <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <ul className="sg-hero-proof">
            {content.proof.map((point, index) => (
              <li key={point}>{index === 0 && <><b aria-hidden="true">★</b>{" "}</>}{point}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sg-showreel">
        <div className="container">
          <WorkflowExplainerVideo
            videoUrl={finalVideoUrl}
            posterUrl={finalPosterUrl}
            ariaLabel="Editly Foundry showreel and founder video"
            aspectRatio="16 / 9"
          />
          <div className="sg-showreel-note">
            <span>{content.videoLabel}</span>
            <p>{content.videoNote}</p>
          </div>
        </div>
      </section>

      {logos.length > 0 && (
        <section className="sg-trusted" aria-label="Selected clients">
          <span>{content.logosLabel}</span>
          <LogoMarquee logos={logos} />
        </section>
      )}
    </div>
  );
}
