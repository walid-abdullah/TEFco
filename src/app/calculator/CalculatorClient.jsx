"use client";

import { useState } from "react";
import Link from "next/link";
import { estimate, money, volumeRates } from "@/lib/estimate";

const KEYS = ["reelsAndShorts", "ugcAds", "talkingHead", "podcast", "motionGraphics"];
const MAX = 200;

// "$30 each, $25 from 10, $22.50 from 20", written from the Prices document.
function rateHint(key, prices) {
  const rows = prices.singleProjects?.[key] || [];
  if (key === "reelsAndShorts" || key === "ugcAds") {
    return volumeRates(rows)
      .map((rate, index) => (index === 0 ? `${money(rate.each)} each` : `${money(rate.each)} from ${rate.from}`))
      .join(" · ");
  }
  if (key === "podcast") return rows.map((row) => `${row.name}: ${money(row.price)}`).join(" · ");
  return rows[0] ? `${money(rows[0].price)} ${rows[0].unit}` : "";
}

export default function CalculatorClient({ content, prices }) {
  const { hero, services, summary } = content;
  const [counts, setCounts] = useState({ reelsAndShorts: 10 });
  const [podcastReels, setPodcastReels] = useState(true);

  const set = (key, value) => setCounts((current) => ({ ...current, [key]: Math.max(0, Math.min(MAX, Number(value) || 0)) }));
  const { lines, total, plan } = estimate(prices, counts, podcastReels);

  return (
    <main className="sg-page">
      <section className="sg-phero on-iris hero-iris">
        <div className="container">
          <span className="section-subtitle">{hero.eyebrow}</span>
          <h1>{hero.title} <span className="combination-font">{hero.accent}</span></h1>
          <div className="sg-phero-foot"><p>{hero.text}</p></div>
        </div>
      </section>

      <section className="sg-band">
        <div className="container sg-calc">
          <div>
            <h2 className="sg-calc-title">{services.title}</h2>
            <div className="sg-calc-list">
              {KEYS.map((key) => {
                const count = counts[key] || 0;
                return (
                  <div className={`sg-calc-row${count ? " is-on" : ""}`} key={key}>
                    <div className="sg-calc-copy">
                      <label htmlFor={`calc-${key}`}>{services[key].name}</label>
                      <p>{rateHint(key, prices)}</p>
                      {key === "podcast" && count > 0 && (
                        <label className="sg-calc-check">
                          <input type="checkbox" checked={podcastReels} onChange={(event) => setPodcastReels(event.target.checked)} />
                          <span>{services.podcastReels}</span>
                        </label>
                      )}
                    </div>
                    <div className="sg-calc-stepper">
                      <button type="button" onClick={() => set(key, count - 1)} disabled={!count} aria-label={`Fewer ${services[key].unit}`}>−</button>
                      <input
                        id={`calc-${key}`}
                        type="number"
                        inputMode="numeric"
                        min="0"
                        max={MAX}
                        value={count}
                        onChange={(event) => set(key, event.target.value)}
                      />
                      <button type="button" onClick={() => set(key, count + 1)} aria-label={`More ${services[key].unit}`}>+</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="sg-calc-summary" aria-live="polite">
            <h2>{summary.title}</h2>
            {lines.length === 0 ? (
              <p className="sg-calc-empty">{summary.empty}</p>
            ) : (
              <ul>
                {lines.map((line) => (
                  <li key={line.key}>
                    <span>{line.count} {services[line.key].unit} × {money(line.each)}</span>
                    <strong>{money(line.total)}</strong>
                  </li>
                ))}
              </ul>
            )}
            <div className="sg-calc-total">
              <span>{summary.totalLabel}</span>
              <strong>{money(total)}</strong>
            </div>
            {plan && (
              <p className="sg-calc-plan">
                {summary.planText.replace("{plan}", plan.name).replace("{price}", money(plan.monthlyPrice))}
              </p>
            )}
            <p className="sg-calc-note">{summary.note}</p>
            <div className="sg-calc-actions">
              <Link href="/book-a-call" className="btn btn-primary">{summary.primaryButton}</Link>
              <Link href="/pricing" className="sg-link">{summary.secondaryButton} <span aria-hidden="true">→</span></Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
