import Link from "next/link";
import CustomPriceCard from "./CustomPriceCard";

export default function ServicePricing({ service, prices, labels }) {

  return (
    <section className="sg-price-stage on-ink" aria-label={`${service} pricing`}>
      <div className="container">
        <span className="section-subtitle">{service}</span>
        <p className="sg-price-word" aria-hidden="true">{labels.bigWord}</p>
        <div className="sg-price-cards" style={{ "--cards": prices.length + 1 }}>
          {prices.map((item) => (
            <article className={`sg-price-card${item.isPopular ? " is-popular" : ""}`} key={item.name}>
              <div className="sg-price-card-top">
                <h3>{item.name}</h3>
                <strong>${item.price.toLocaleString("en-US")}<small> {item.unit}</small></strong>
              </div>
              <div className="sg-price-card-body"><p>{item.note}</p></div>
              <Link href={`/book-a-call?service=${encodeURIComponent(service)}&budget=${encodeURIComponent(`$${item.price}`)}`} className="sg-price-btn">Get started <span aria-hidden="true">→</span></Link>
            </article>
          ))}
          <CustomPriceCard service={service} title={labels.customTitle} note={labels.customText} buttonLabel={labels.discussButton} />
        </div>
        <Link href="/pricing" className="sg-link sg-price-more">{labels.monthlyLink} <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
