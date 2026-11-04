"use client";

import { useEffect, useRef, useState } from "react";

const TONES = ["ink", "1", "4", "2"];

export default function HomepageMetrics({ metrics }) {
  const sectionRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [values, setValues] = useState(metrics.map(() => 0));

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return undefined;

    const duration = 1300;
    const startTime = performance.now();
    let frameId;

    const animate = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValues(metrics.map((metric) => Number((metric.target * eased).toFixed(Number.isInteger(metric.target) ? 0 : 1))));
      if (progress < 1) frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [started]);

  return (
    <div ref={sectionRef} className="sg-metrics" aria-label="Studio metrics">
      {metrics.map((metric, index) => (
        <div key={metric.label} className={`tone-${TONES[index % TONES.length]}`}>
          <strong>{metric.prefix}{values[index]}{metric.suffix}</strong>
          <span>{metric.label}</span>
        </div>
      ))}
    </div>
  );
}
