import Link from "next/link";
import FAQSchema from "@/components/FAQSchema";
import { contentMeta, getContent } from "@/lib/content";

export function generateMetadata() {
  return contentMeta("pageServices", "/services");
}

export default async function ServicesHubPage() {
  const { hero, list, statement, faq } = await getContent("pageServices");

  return (
    <main className="sg-page">
      <section className="sg-phero hero-ink on-ink">
        <div className="container">
          <h1>
          <span className="section-subtitle">{hero.eyebrow}</span>
          {hero.title} <span className="combination-font">{hero.accent}</span></h1>
          <div className="sg-phero-foot">
            <p>{hero.text}</p>
          </div>
        </div>
      </section>

      <section className="sg-band">
        <div className="container sg-sv-list">
          {list.services.map((service, index) => (
            <Link href={service.link} className="sg-sv-row" key={service.title} data-rise>
              <span className="sg-sv-num">{String(index + 1).padStart(2, "0")}</span>
              <div className="sg-sv-copy">
                <h2>{service.title}</h2>
                <p>{service.text}</p>
                <ul>{service.tags.map((item) => <li key={item}>{item}</li>)}</ul>
                <b>{list.exploreLabel} <span aria-hidden="true">→</span></b>
              </div>
              <div className="sg-sv-img" style={{ backgroundImage: `url(${service.image})` }} />
            </Link>
          ))}
        </div>
      </section>

      <section className="sg-band band-iris on-iris sg-band-reveal">
        <div className="container">
          <p className="sg-statement">{statement.text}</p>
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
      <FAQSchema faqs={faq.questions} />
    </main>
  );
}
