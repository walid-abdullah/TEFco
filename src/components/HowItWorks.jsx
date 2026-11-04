"use client";

import { useEffect, useRef } from "react";
import { homeDefaults } from "@/content/home";

export default function HowItWorks({ content = homeDefaults.howItWorks }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        observer.disconnect();
      }
    }, { threshold: 0.35 });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="sg-section sg-how">
      <div className="container">
        <span className="section-subtitle">{content.eyebrow}</span>
        <h2>{content.title}<br /><span className="combination-font">{content.accent}</span></h2>
        <ol className="sg-how-steps">
          {content.steps.map((step, index) => (
            <li key={step.title} style={{ "--step": index }}>
              <b>{index + 1}</b>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
