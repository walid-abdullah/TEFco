import JsonLd from "./JsonLd";

export default function FAQSchema({ faqs = [], url }) {
  if (!faqs || faqs.length === 0) return null;

  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer
      }
    }))
  };

  return <JsonLd data={ld} />;
}
