import Link from "next/link";
import CompareSection from "@/components/CompareSection";
import FAQSchema from "@/components/FAQSchema";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta({
  title: "Video Editing Agency vs Freelancer vs In-House Editor",
  description: "Compare a video editing agency, a freelancer and an in-house editor on cost, speed and reliability, and see which one fits your content.",
  path: "/video-editing-agency-vs-freelancer",
});

const options = [
  {
    title: "A freelance video editor",
    good: "A freelancer can be a great choice when you publish now and then, have a clear style, and enjoy working one to one. Good freelancers often cost less per video, and you can find one quickly.",
    watch: "You depend on one person. If they are busy, ill or move on, your publishing stops while you find someone new. Quality and speed vary from person to person, and you still manage the briefs, deadlines and feedback yourself.",
  },
  {
    title: "An in-house editor",
    good: "A full-time editor learns your brand deeply, sits close to your team and can react quickly. This makes sense when you have a constant, high volume of video and enough work to fill every week.",
    watch: "You take on a salary, software, equipment and management, plus the time it takes to hire. You also keep paying when output slows down, and one person rarely covers short-form, podcasts and motion graphics equally well.",
  },
  {
    title: "A video editing agency",
    good: "An agency gives you a team and a process for a predictable monthly price. You can usually cover several formats in one place, and the work continues when one editor is away. It suits teams that publish regularly and want editing off their plate.",
    watch: "A new agency needs time to learn your style, so the first few videos may need more notes. You also have less day-to-day control than with your own employee, so clear feedback and a good brief matter.",
  },
];

const choices = [
  ["Publishing occasionally, on a small budget", "Start with a freelancer. You do not need a monthly commitment yet."],
  ["Publishing every week in more than one format", "An agency usually fits best, because one team can handle reels, podcasts and long-form together."],
  ["Editing every day, and video is central to the business", "Consider an in-house editor, possibly with an agency for overflow and special projects."],
];

const faqs = [
  { question: "Is an agency more expensive than a freelancer?", answer: "Per video, a freelancer can be cheaper. Compare the full picture, though: the time you spend managing the work, delays when someone is unavailable, and the cost of finding a replacement. Our monthly packages start at $499." },
  { question: "Can I try an agency before committing?", answer: "With us, yes. You can start with a single project, or use a monthly package that you can pause or cancel anytime." },
  { question: "How fast is an agency compared with a freelancer?", answer: "It depends on who you hire. We deliver a first cut within 24–48 hours. A freelancer's speed depends on their schedule, and hiring in-house can take far longer before work begins." },
  { question: "Can I use an agency alongside my own editor?", answer: "Yes. Many teams keep an editor for daily work and use an agency for extra volume, or for formats their editor does not cover." },
];

export default function AgencyVsFreelancerPage() {
  return (
    <main className="sg-page">
      <FAQSchema faqs={faqs} />
      <section className="sg-phero hero-ink on-ink">
        <div className="container">
          <h1>
            <span className="section-subtitle">Video editing agency vs freelancer vs in-house</span>
            Who should edit <span className="combination-font">your videos?</span>
          </h1>
          <div className="sg-phero-foot">
            <p>There is no single right answer. It depends on how much you publish, your budget and how much of the work you want to manage. Here is an honest comparison, including when we are not the best choice.</p>
          </div>
        </div>
      </section>

      <CompareSection />

      <section className="sg-band">
        <div className="container">
          <span className="section-subtitle">The trade-offs</span>
          <h2 className="sg-narrow">Where each option works, and where it doesn&apos;t</h2>
          <div className="sg-columns">
            {options.map((option) => (
              <article key={option.title} data-rise>
                <h3>{option.title}</h3>
                <p><strong>Where it works:</strong> {option.good}</p>
                <p><strong>What to watch:</strong> {option.watch}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sg-band">
        <div className="container sg-split">
          <div>
            <span className="section-subtitle">How to choose</span>
            <h2>Start with how often <span className="combination-font">you publish.</span></h2>
            <p className="sg-split-note">Volume and consistency usually matter more than price per video. Work out how many videos you need each month, then count the time you would spend managing them.</p>
            <Link href="/calculator" className="sg-link">Estimate your monthly cost <span aria-hidden="true">→</span></Link>
          </div>
          <div className="sg-lines">
            {choices.map(([title, text]) => (
              <div key={title} data-rise><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sg-faq">
        <div className="container sg-faq-grid">
          <div>
            <span className="section-subtitle">Common questions</span>
            <h2>Good questions.<br /><span className="combination-font">Clear answers.</span></h2>
          </div>
          <div className="sg-faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary><span>{faq.question}</span><i aria-hidden="true" /></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
