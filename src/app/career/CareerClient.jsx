"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const GENERAL = { title: "General application", department: "Open application" };

function Field({ label, children }) {
  return (
    <label className="sg-apply-field">
      <span>{label}</span>
      {children}
    </label>
  );
}

function ApplyForm({ job, form, onClose }) {
  const [tools, setTools] = useState([]);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const toggleTool = (tool) => setTools((current) => (current.includes(tool) ? current.filter((item) => item !== tool) : [...current, tool]));

  const submit = async (event) => {
    event.preventDefault();
    setStatus("sending");
    const data = new FormData(event.target);
    const payload = {
      jobTitle: job.title,
      department: job.department,
      fullName: data.get("fullName"),
      email: data.get("email"),
      phone: data.get("phone"),
      location: data.get("location"),
      education: data.get("education"),
      experienceYears: data.get("experienceYears"),
      tools,
      portfolioUrl: data.get("portfolioUrl"),
      pastChannels: data.get("pastChannels"),
      salaryExpectation: data.get("salaryExpectation") ? `$${String(data.get("salaryExpectation")).replace(/^\$/, "")} / month` : "",
      availability: data.get("availability"),
      coverNote: data.get("coverNote"),
    };
    try {
      const response = await fetch("/api/career", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      setStatus(response.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  // Rendered on <body>, so page transitions and the menu bar can never sit on top of it.
  return createPortal(
    <div className="sg-apply" role="dialog" aria-modal="true" aria-labelledby="apply-title" onClick={onClose}>
      <div className="sg-apply-panel" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="sg-apply-close" onClick={onClose} aria-label="Close">×</button>

        {status === "done" ? (
          <div className="sg-apply-done">
            <h2 id="apply-title">{form.doneTitle}</h2>
            <p>{form.doneText}</p>
            <button type="button" className="btn btn-primary" onClick={onClose}>{form.doneButton}</button>
          </div>
        ) : (
          <>
            <span className="section-subtitle">{form.eyebrow}</span>
            <h2 id="apply-title">{job.title}</h2>
            <p className="sg-apply-intro">{form.intro}</p>

            <form onSubmit={submit} className="sg-apply-form">
              <Field label={form.nameLabel}><input name="fullName" required autoComplete="name" placeholder={form.namePlaceholder} /></Field>
              <Field label={form.emailLabel}><input name="email" type="email" required autoComplete="email" placeholder={form.emailPlaceholder} /></Field>
              <Field label={form.phoneLabel}><input name="phone" type="tel" required autoComplete="tel" placeholder={form.phonePlaceholder} /></Field>
              <Field label={form.locationLabel}><input name="location" required autoComplete="address-level2" placeholder={form.locationPlaceholder} /></Field>
              <Field label={form.educationLabel}><input name="education" required placeholder={form.educationPlaceholder} /></Field>
              <Field label={form.experienceLabel}>
                <select name="experienceYears" required defaultValue="">
                  <option value="" disabled>Choose one</option>
                  {form.experienceOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </Field>

              <fieldset className="sg-apply-tools">
                <legend>{form.toolsLabel}</legend>
                <div>
                  {form.tools.map((tool) => (
                    <button type="button" key={tool} aria-pressed={tools.includes(tool)} onClick={() => toggleTool(tool)}>{tool}</button>
                  ))}
                </div>
              </fieldset>

              <Field label={form.portfolioLabel}><input name="portfolioUrl" type="url" required placeholder={form.portfolioPlaceholder} /></Field>
              <Field label={form.channelsLabel}><input name="pastChannels" placeholder={form.channelsPlaceholder} /></Field>
              <Field label={form.rateLabel}><input name="salaryExpectation" required inputMode="numeric" placeholder={form.ratePlaceholder} /></Field>
              <Field label={form.availabilityLabel}>
                <select name="availability" required defaultValue="">
                  <option value="" disabled>Choose one</option>
                  {form.availabilityOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </Field>
              <Field label={form.noteLabel}><textarea name="coverNote" rows={4} placeholder={form.notePlaceholder} /></Field>

              {status === "error" && <p className="sg-apply-error" role="alert">{form.errorText}</p>}
              <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
                {status === "sending" ? form.sending : form.submit}
              </button>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}

export default function CareerClient({ content }) {
  const { hero, perks, roles, general, form } = content;
  const [job, setJob] = useState(null);

  return (
    <main className="sg-page">
      <section className="sg-phero">
        <div className="container">
          <span className="section-subtitle">{hero.eyebrow}</span>
          <h1>{hero.title} <span className="combination-font">{hero.accent}</span></h1>
          <div className="sg-phero-foot"><p>{hero.text}</p></div>
        </div>
      </section>

      <section className="sg-band sg-career-perks">
        <div className="container">
          <h2 className="sg-career-label">{perks.title}</h2>
          <div className="sg-columns is-four">
            {perks.items.map((perk, index) => (
              <article key={perk.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{perk.title}</h3>
                <p>{perk.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sg-band sg-career-roles">
        <div className="container sg-faq-grid">
          <div>
            <span className="section-subtitle">{roles.eyebrow}</span>
            <h2>{roles.title} <span className="combination-font">{roles.accent}</span></h2>
          </div>

          <div className="sg-faq-list sg-roles">
            {roles.jobs.map((role) => (
              <details key={role.title}>
                <summary>
                  <span className="sg-role-head">
                    <small>{role.department}</small>
                    {role.title}
                    <em>{[role.employment, role.salary].filter(Boolean).join(" · ")}</em>
                  </span>
                  <i aria-hidden="true" />
                </summary>
                <div className="sg-role-body">
                  <p>{role.description}</p>
                  {role.requirements.length > 0 && (
                    <>
                      <h3>{roles.requirementsTitle}</h3>
                      <ul className="sg-ticks">
                        {role.requirements.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </>
                  )}
                  <button type="button" className="btn btn-primary" onClick={() => setJob(role)}>
                    {roles.applyLabel} <span aria-hidden="true">→</span>
                  </button>
                </div>
              </details>
            ))}

            <div className="sg-role-general">
              <div>
                <h3>{general.title}</h3>
                <p>{general.text}</p>
              </div>
              <button type="button" className="sg-link" onClick={() => setJob(GENERAL)}>
                {general.button} <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {job && <ApplyForm job={job} form={form} onClose={() => setJob(null)} />}
    </main>
  );
}
