"use client";

import { useState } from "react";

export default function PricingFaq({ content }) {
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (idx) => setOpenFaq(openFaq === idx ? null : idx);

  return (
      <section className="pricing-faq-section section-padding" style={{ position: 'relative' }}>
        <div className="container pricing-faq-container">
          <div className="pricing-faq-heading text-center reveal-on-scroll">
            <span className="section-subtitle">{content.eyebrow}</span>
            <h2>
              {content.title} <span className="combination-font">{content.accent}</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              {content.text}
            </p>
          </div>

          <div className="pricing-faq-list">
            {content.questions.map((faq, idx) => (
              <div
                key={idx}
                className={`pricing-faq-item glass-card ${openFaq === idx ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="pricing-faq-trigger"
                  aria-expanded={openFaq === idx}
                  aria-controls={`pricing-faq-answer-${idx}`}
                >
                  <span>{faq.question}</span>
                  <i className="fa-solid fa-arrow-down" aria-hidden="true"></i>
                </button>

                {openFaq === idx && (
                  <div id={`pricing-faq-answer-${idx}`} className="pricing-faq-answer">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}
