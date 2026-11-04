import Link from 'next/link';
import { notFound } from 'next/navigation';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import WorkflowExplainerVideo from '@/components/WorkflowExplainerVideo';
import { pageMeta } from '@/lib/pageMeta';
import { fetchCaseStudies } from '@/sanity/articles';

const FULL_STORY_SLUG = "saas-founder-reels-case-study";
const findStudy = async (slug) => (await fetchCaseStudies()).find((study) => study.slug === slug);

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = await findStudy(slug);
  if (!study) return { title: "Case Study Not Found" };
  const title = study.seoTitle || `${study.title.slice(0, 40)} | Editly Foundry Case Study`;
  const description = (study.description || "").length > 155 ? `${study.description.slice(0, 152).replace(/\s+\S*$/, "")}...` : study.description;
  return pageMeta({ title, description, path: `/case-studies/${slug}`, image: study.image || undefined });
}

// One story, built from the case study's own details.
function CaseStudy({ study }) {
  return (
    <main className="sg-page sg-case">
      <section className="sg-phero hero-ink on-ink">
        <div className="container">
          <h1>
            <span className="section-subtitle">Video editing case study: {study.client}</span>
            {study.title}
          </h1>
          <div className="sg-phero-foot"><p>{study.description}</p></div>
        </div>
      </section>
      <section className="sg-band">
        <div className="container">
          {study.metrics.length > 0 && (
            <div className="sg-case-metrics">
              {study.metrics.map((metric) => (
                <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>
              ))}
            </div>
          )}
          {study.videoUrl && <WorkflowExplainerVideo videoUrl={study.videoUrl} posterUrl={study.image} ariaLabel={study.title} aspectRatio="16 / 9" />}
          <div className="sg-guide">
            {study.problem && <article><h2>The challenge</h2><p>{study.problem}</p></article>}
            {study.solution && <article><h2>What we did</h2><p>{study.solution}</p></article>}
            {study.results?.length > 0 && <article><h2>The results</h2><ul>{study.results.map((result) => <li key={result}>{result}</li>)}</ul></article>}
            {study.deliverables && <article><h2>What we delivered</h2><p>{study.deliverables}</p></article>}
            {study.turnaround && <article><h2>Turnaround</h2><p>{study.turnaround}</p></article>}
          </div>
          <div className="sg-case-actions">
            <Link href="/book-a-call" className="btn btn-primary">Book a call <span aria-hidden="true">→</span></Link>
            <Link href="/case-studies" className="sg-link">All case studies <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default async function CaseStudyDetailPage({ params }) {
  const { slug } = await params;
  const study = await findStudy(slug);
  if (!study) notFound();
  return slug === FULL_STORY_SLUG ? <FullStory /> : <CaseStudy study={study} />;
}

function FullStory() {
  return (
    <div className="case-study-detail-page" style={{ minHeight: '100vh', padding: '140px 0 100px', position: 'relative' }}>
      <div className="container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
        
        {/* Breadcrumb Back Link */}
        <div style={{ marginBottom: '30px' }}>
          <Link href="/case-studies" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--accent-blue-light)', fontWeight: '700', fontSize: '0.95rem' }}>
            <i className="fa-solid fa-arrow-left"></i>
            <span>Back to All Case Studies</span>
          </Link>
        </div>

        {/* Title Header */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ display: 'inline-flex', gap: '10px', alignItems: 'center', marginBottom: '14px' }}>
            <span style={{ padding: '6px 16px', borderRadius: '50px', background: 'rgba(91, 46, 255, 0.15)', color: '#5B2EFF', fontWeight: '800', fontSize: '0.8rem', textTransform: 'uppercase' }}>
              B2B SaaS Growth Case Study
            </span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>48-Hour Turnaround Cycle</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)', fontWeight: '800', lineHeight: '1.2', marginBottom: '20px' }}>
            Scaling Video Output to <span className="combination-font">+4.8M Organic Views</span> in 60 Days
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', lineHeight: '1.7', maxWidth: '850px' }}>
            How we partnered with the founding team to transform low-retention Loom walkthroughs and webcam recordings into an algorithmic powerhouse across TikTok, YouTube Shorts, and Instagram Reels.
          </p>
        </div>

        {/* Interactive Before/After Drag Showcase */}
        <div style={{ marginBottom: '60px' }}>
          <BeforeAfterSlider />
          <div style={{ textAlign: 'center', marginTop: '14px', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            <i className="fa-solid fa-arrows-left-right" style={{ marginRight: '8px' }}></i>
            Drag the handle to see the exact difference between raw founder recording and our 24–48h final asset.
          </div>
        </div>

        {/* Deep Breakdown Metrics Grid */}
        <div 
          className="glass-card" 
          style={{
            borderRadius: '28px',
            padding: '40px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '24px',
            marginBottom: '60px',
            border: '1px solid var(--glass-border)'
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#5B2EFF', marginBottom: '4px' }}>+4.8M</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>Organic Impressions</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0B7A55', marginBottom: '4px' }}>74.2%</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>Hook Retention Rate</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#5B2EFF', marginBottom: '4px' }}>$380K</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>Attributed Pipeline</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#F59E0B', marginBottom: '4px' }}>36 Hours</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>Avg Draft Delivery</div>
          </div>
        </div>

        {/* Execution Strategy: 3-Step Hook Engineering */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: '800' }}>
            The 3-Step <span className="combination-font">Foundry Retention Framework</span>
          </h2>

          <div className="glass-card" style={{ padding: '30px', borderRadius: '20px' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#5B2EFF', marginBottom: '10px' }}>
              1. The 3-Second Scroll Stopper (Visual Pattern Interrupt)
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', margin: 0 }}>
              We analyzed viewer drop-off analytics and replaced standard conversational intros with dynamic kinetic typography, 3D icon pop-ins, and high-frequency sound effects that force users to stop scrolling immediately.
            </p>
          </div>

          <div className="glass-card" style={{ padding: '30px', borderRadius: '20px' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#0B7A55', marginBottom: '10px' }}>
              2. Pacing Rhythm & Dead Air Elimination
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', margin: 0 }}>
              Every hesitation, breath, and silence was trimmed to maintain a relentless narrative pace. We layered subtle background ambient risers and B-roll visuals to sustain viewer engagement through the middle 30 seconds.
            </p>
          </div>

          <div className="glass-card" style={{ padding: '30px', borderRadius: '20px' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#5B2EFF', marginBottom: '10px' }}>
              3. Hollywood Film LUT Color Grading & Mastered Audio
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', margin: 0 }}>
              We took flat camera sensor colors and applied custom cinematic LUTs tailored to the founder&apos;s brand palette, combined with multi-band compression to ensure studio-grade vocal clarity.
            </p>
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div 
          className="glass-card text-center" 
          style={{
            padding: '60px 40px',
            borderRadius: '30px',
            background: 'linear-gradient(135deg, rgba(91, 46, 255, 0.2) 0%, rgba(139, 92, 246, 0.15) 100%)',
            border: '1px solid rgba(91, 46, 255, 0.35)'
          }}
        >
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '14px' }}>
            Ready to Re-Engineer Your Video Content?
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 30px' }}>
            Book an intro call to see how our dedicated post-production pod scales your output in 24–48 hours.
          </p>
          <Link href="/book-a-call" className="btn btn-primary btn-lg pop-btn">
            <span>Book a 15-Min Intro Call ➔</span>
          </Link>
        </div>

      </div>
    </div>
  );
}
