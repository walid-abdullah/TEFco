"use client";

export default function FAQSection({ faqs, content }) {
  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="sg-faq">
      <div className="container sg-faq-grid">
        <div className="reveal-on-scroll">
          <span className="section-subtitle">{content.eyebrow}</span>
          <h2>{content.title}<br /><span className="combination-font">{content.accent}</span></h2>
        </div>
        <div className="sg-faq-list reveal-on-scroll">
          {faqs.map((faq, index) => (
            <details key={faq._id || index}>
              <summary>
                <span>{faq.question}</span>
                <i aria-hidden="true" />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
