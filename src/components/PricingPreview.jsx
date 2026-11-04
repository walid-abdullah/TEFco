import Link from "next/link";

export default function PricingPreview({ content, plans }) {
  return (
    <section className="sg-section sg-plans">
      <div className="container">
        <div className="home-foundry-section-head">
          <div>
            <span className="section-subtitle">{content.eyebrow}</span>
            <h2>{content.title}<br /><span className="combination-font">{content.accent}</span></h2>
          </div>
          <Link href="/calculator" className="sg-link">{content.calculatorLink} <span aria-hidden="true">→</span></Link>
        </div>
        <div className="sg-plans-grid">
          {plans.map((plan) => (
            <Link href="/pricing" key={plan.name} data-rise>
              <h3>{plan.name}</h3>
              <p>{plan.audience}</p>
              <strong>${plan.monthlyPrice.toLocaleString("en-US")}<small> / month</small></strong>
              <em>{plan.features[0]}</em>
            </Link>
          ))}
          <Link href="/pricing" className="is-custom" data-rise>
            <h3>{content.customTitle}</h3>
            <p>{content.customText}</p>
            <strong>{content.customPrice}</strong>
            <em>{content.customNote}</em>
          </Link>
        </div>
        <Link href="/pricing" className="btn btn-primary sg-plans-cta">{content.cta} <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
