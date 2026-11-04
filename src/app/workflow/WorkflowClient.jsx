"use client";

import { useEffect, useState } from "react";
import WorkflowExplainerVideo from "@/components/WorkflowExplainerVideo";

const WORKFLOW_VIDEO_URL = process.env.NEXT_PUBLIC_WORKFLOW_VIDEO_URL;
const stepNumber = (index) => String(index + 1).padStart(2, "0");

export default function WorkflowClient({ content }) {
  const { hero, keys, steps, video, tools, principles, expectations, faq } = content;
  const videoUrl = video.explainerVideoUrl || WORKFLOW_VIDEO_URL;
  const [activeStep, setActiveStep] = useState(-1);
  const currentStep = Math.max(activeStep, 0);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveStep(Number(entry.target.dataset.step));
      });
    }, { rootMargin: "-130px 0px -70% 0px" });
    document.querySelectorAll(".sg-wf-step").forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="sg-page">
      <section className="sg-phero sg-phero-cut">
        <div className="sg-playcut" aria-hidden="true" />
        <div className="container">
          <h1>
          <span className="section-subtitle">{hero.eyebrow}</span>
          {hero.title} <span className="combination-font">{hero.accent}</span></h1>
          <div className="sg-phero-foot">
            <p>{hero.text}</p>
          </div>
        </div>
      </section>

      <section className="sg-stages on-ink" aria-label="The five steps">
        <div className="sg-stages-art" aria-hidden="true">
          <b>{keys.bigWord}</b>
          <em>{keys.smallWord}</em>
        </div>
        <ol className="sg-stages-cards">
          {steps.items.map((step, index) => (
            <li key={step.label}>
              <a href={`#step-${stepNumber(index)}`} className={`sg-key${activeStep === index ? " is-down" : ""}`} aria-current={activeStep === index ? "step" : undefined}>
                <span className="sg-key-cap">
                  <span className="sg-key-face">
                    <span className="sg-key-num">{stepNumber(index)}</span>
                    <strong>{step.label}</strong>
                    <small>{step.timing}</small>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section className="sg-wf">
        <div className="container sg-wf-grid">
          <nav className="sg-wf-index" aria-label="Workflow steps">
            <span>{steps.listLabel}</span>
            <div className="sg-wf-rows" style={{ "--step": currentStep, "--rows": steps.items.length }}>
              <i className="sg-wf-playhead" aria-hidden="true" />
              {steps.items.map((step, index) => (
                <a key={step.label} href={`#step-${stepNumber(index)}`} className={currentStep === index ? "is-active" : ""}>
                  <b>{stepNumber(index)}</b>{step.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="sg-wf-steps">
            {steps.items.map((step, index) => (
              <article className="sg-wf-step" id={`step-${stepNumber(index)}`} data-step={index} key={step.label}>
                <div className="sg-wf-step-head">
                  <span>Step {stepNumber(index)}</span>
                  <em>{step.timing}</em>
                </div>
                <h2>{step.title}</h2>
                <p>{step.text}</p>
                <dl>
                  <div><dt>{steps.youLabel}</dt><dd>{step.youDo}</dd></div>
                  <div><dt>{steps.weLabel}</dt><dd>{step.weDo}</dd></div>
                  <div><dt>{steps.receiveLabel}</dt><dd><strong>{step.youReceive}</strong></dd></div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sg-band band-ink on-ink sg-band-reveal">
        <div className="container">
          {videoUrl && (
            <>
              <div className="home-foundry-section-head">
                <div>
                  <span className="section-subtitle">{video.eyebrow}</span>
                  <h2>{video.title} <span className="combination-font">{video.accent}</span></h2>
                </div>
              </div>
              <WorkflowExplainerVideo videoUrl={videoUrl} ariaLabel="Workflow overview" aspectRatio="16 / 9" />
            </>
          )}
          <span className="section-subtitle">{tools.eyebrow}</span>
          <h2 className="sg-narrow">{tools.title} <span className="combination-font">{tools.accent}</span></h2>
          <div className="sg-tools">
            <ul className="sg-tool-keys">
              {tools.items.map((tool) => (
                <li key={tool.name} className={tool.logo ? undefined : "is-text"}>
                  <span className="sg-key">
                    <span className="sg-key-cap">
                      <span className="sg-key-face">
                        {tool.logo && <img src={tool.logo} alt="" width="24" height="24" loading="lazy" />}
                        <small>{tool.name}</small>
                      </span>
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="sg-group sg-group-iris on-iris sg-band-reveal">
      <section className="sg-band">
        <div className="container sg-split">
          <div>
            <span className="section-subtitle">{principles.eyebrow}</span>
            <h2>{principles.title}<br /><span className="combination-font">{principles.accent}</span></h2>
          </div>
          <div className="sg-lines">
            {principles.items.map(({ title, text }) => (
              <div key={title} data-rise><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sg-band">
        <div className="container sg-split">
          <div>
            <span className="section-subtitle">{expectations.eyebrow}</span>
            <h2>{expectations.title} <span className="combination-font">{expectations.accent}</span></h2>
          </div>
          <ul className="sg-checklist">
            {expectations.items.map((item) => <li key={item} data-rise>{item}</li>)}
          </ul>
        </div>
      </section>

      </div>

      <section className="sg-faq">
        <div className="container sg-faq-grid">
          <div>
            <span className="section-subtitle">{faq.eyebrow}</span>
            <h2>{faq.title}<br /><span className="combination-font">{faq.accent}</span></h2>
          </div>
          <div className="sg-faq-list">
            {faq.questions.map(({ question, answer }) => (
              <details key={question}>
                <summary><span>{question}</span><i aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
