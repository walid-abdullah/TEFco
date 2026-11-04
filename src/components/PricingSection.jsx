import Link from "next/link";
import CustomPriceCard from "./CustomPriceCard";
import { SERVICE_GROUPS } from "@/content/prices";

export default function PricingSection({ content, prices }) {
  const plans = prices.monthlyPackages;
  return (
    <>
      <section className="sg-price-stage is-page on-ink">
        <div className="container">
          <h1 className="sg-price-word">
          <span className="section-subtitle">{content.hero.eyebrow}</span>
          {content.hero.bigWord}</h1>
          <div className="sg-price-cards" style={{ "--cards": plans.length + 1 }}>
            {plans.map((plan) => (
              <article className={`sg-price-card${plan.isPopular ? " is-popular" : ""}`} key={plan.name}>
                <div className="sg-price-card-top">
                  <h2>{plan.name}</h2>
                  <strong>${plan.monthlyPrice.toLocaleString("en-US")}<small> / month</small></strong>
                </div>
                <div className="sg-price-card-body">
                  <p>{plan.audience}</p>
                  <ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                </div>
                <Link href={`/book-a-call?plan=${encodeURIComponent(plan.name)}&budget=${encodeURIComponent(`$${plan.monthlyPrice} per month`)}`} className="sg-price-btn">{content.hero.chooseLabel} {plan.name} <span aria-hidden="true">→</span></Link>
              </article>
            ))}
            <CustomPriceCard title={content.hero.customTitle} unit="/ month" note={content.hero.customText} buttonLabel={content.servicePages.discussButton} />
          </div>
        </div>
      </section>

      <section className="sg-band sg-rates">
        <div className="container">
          <div className="home-foundry-section-head">
            <div>
              <span className="section-subtitle">{content.singleProjects.eyebrow}</span>
              <h2>{content.singleProjects.title} <span className="combination-font">{content.singleProjects.accent}</span></h2>
            </div>
            <p>{content.singleProjects.text}</p>
          </div>
          <div className="sg-rates-grid">
            {SERVICE_GROUPS.map(({ key, service, link }) => (
              <Link href={link} key={service} data-rise>
                <h3>{service}</h3>
                <ul>
                  {prices.singleProjects[key].map((item) => (
                    <li key={item.name}><span>{item.name}<em>{item.note}</em></span><strong>${item.price}</strong></li>
                  ))}
                </ul>
                <b>{content.singleProjects.seeLabel} {service} <span aria-hidden="true">→</span></b>
              </Link>
            ))}
            <Link href="/book-a-call" className="is-custom" data-rise>
              <h3>{content.singleProjects.otherTitle}</h3>
              <p>{content.singleProjects.otherText}</p>
              <b>{content.singleProjects.otherCta} <span aria-hidden="true">→</span></b>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
