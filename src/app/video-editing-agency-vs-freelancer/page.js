import Link from "next/link";
import CompareSection from "@/components/CompareSection";
import FAQSchema from "@/components/FAQSchema";
import { contentMeta, getContent } from "@/lib/content";

export function generateMetadata() {
  return contentMeta("pageCompare", "/video-editing-agency-vs-freelancer");
}

export default async function AgencyVsFreelancerPage() {
  const [{ hero, tradeOffs, choosing, faq }, home, prices] = await Promise.all([getContent("pageCompare"), getContent("pageHome"), getContent("pricesContent")]);

  return (
    <main className="sg-page">
      <FAQSchema faqs={faq.questions} />
      <section className="sg-phero hero-ink on-ink">
        <div className="container">
          <h1>
            <span className="section-subtitle">{hero.eyebrow}</span>
            {hero.title} <span className="combination-font">{hero.accent}</span>
          </h1>
          <div className="sg-phero-foot">
            <p>{hero.text}</p>
          </div>
        </div>
      </section>

      <CompareSection content={home.comparison} plans={prices.monthlyPackages} />

      <section className="sg-band">
        <div className="container">
          <span className="section-subtitle">{tradeOffs.eyebrow}</span>
          <h2 className="sg-narrow">{tradeOffs.title}</h2>
          <div className="sg-columns">
            {tradeOffs.options.map((option) => (
              <article key={option.title} data-rise>
                <h3>{option.title}</h3>
                <p><strong>{tradeOffs.worksLabel}</strong> {option.works}</p>
                <p><strong>{tradeOffs.watchLabel}</strong> {option.watch}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sg-band">
        <div className="container sg-split">
          <div>
            <span className="section-subtitle">{choosing.eyebrow}</span>
            <h2>{choosing.title} <span className="combination-font">{choosing.accent}</span></h2>
            <p className="sg-split-note">{choosing.text}</p>
            <Link href="/calculator" className="sg-link">{choosing.linkLabel} <span aria-hidden="true">→</span></Link>
          </div>
          <div className="sg-lines">
            {choosing.situations.map(({ title, text }) => (
              <div key={title} data-rise><h3>{title}</h3><p>{text}</p></div>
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
    </main>
  );
}
