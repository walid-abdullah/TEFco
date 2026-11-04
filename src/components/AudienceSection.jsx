import Link from "next/link";

export default function AudienceSection({ content }) {
  return (
    <section className="sg-section sg-audience">
      <div className="container">
        <span className="section-subtitle">{content.eyebrow}</span>
        <h2>{content.title}<br /><span className="combination-font">{content.accent}</span></h2>
        <div className="sg-audience-list">
          {content.groups.map((item) => (
            <Link href={item.link} key={item.title} data-rise>
              <h3>{item.title}</h3>
              <p>{item.problem}</p>
              <strong>{item.result} <span aria-hidden="true">→</span></strong>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
