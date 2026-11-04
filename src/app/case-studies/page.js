import Link from 'next/link';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import { pageMeta } from "@/lib/pageMeta";
import { fetchCaseStudies } from "@/sanity/articles";

export const metadata = pageMeta({
  title: "Video Editing Case Studies & Results | Editly Foundry",
  description: "Real video editing results: 4.8M organic views for a SaaS founder, 45 clips from one podcast and a 3.8x ROAS ad campaign. See how each was done.",
  path: "/case-studies",
});

// New case studies from Sanity appear within a minute.
export const revalidate = 60;

export default async function CaseStudiesPage() {
  const caseStudies = await fetchCaseStudies();

  return (
    <div className="case-studies-page" style={{ minHeight: '100vh', padding: '140px 0 100px', position: 'relative' }}>
      <div className="container" style={{ maxWidth: '1280px', margin: '0 auto' }}>
        
        {/* Header */}
        <div className="on-ink hero-ink sg-page-hero reveal-on-scroll">
          <h1 className="section-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.8rem)', fontWeight: '800', marginBottom: '20px' }}>
          <span className="section-subtitle">
            <i className="fa-solid fa-chart-simple" style={{ marginRight: '8px' }}></i>
            Video editing case studies
          </span>
          
            Raw Footage In. <span className="combination-font">Viral Impact Out.</span>
          </h1>
          <p className="section-description" style={{ maxWidth: '750px', margin: '0 auto', fontSize: '1.15rem', color: 'var(--text-secondary)' }}>
            Explore how our dedicated post-production pods engineer viral hooks, elevate retention curves, and scale revenue for top brands.
          </p>
        </div>

        {/* Case Studies Deep Dive Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
          {caseStudies.map((cs, idx) => (
            <div
              key={cs.slug}
              className="glass-card reveal-on-scroll"
              style={{
                borderRadius: '32px',
                padding: '45px',
                display: 'grid',
                gridTemplateColumns: '1.1fr 1fr',
                gap: '45px',
                alignItems: 'center',
                border: '1px solid var(--glass-border)'
              }}
            >
              {/* Left Column: Interactive Before/After Drag Slider */}
              <div>
                <BeforeAfterSlider />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '14px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  <span><i className="fa-solid fa-arrows-left-right" style={{ marginRight: '6px' }}></i>Drag slider to compare raw vs final edit</span>
                  <span style={{ color: '#0B7A55', fontWeight: '700' }}><i className="fa-solid fa-check" style={{ marginRight: '4px' }}></i>48h Turnaround</span>
                </div>
              </div>

              {/* Right Column: Case Study Data, Story & Metrics */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                  <span style={{ padding: '6px 14px', borderRadius: '50px', background: 'rgba(91, 46, 255, 0.15)', color: '#5B2EFF', fontWeight: '800', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    {cs.category}
                  </span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{cs.client}</span>
                </div>

                <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', fontWeight: '800', marginBottom: '16px', lineHeight: '1.2' }}>
                  {cs.title}
                </h2>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '25px' }}>
                  {cs.description}
                </p>

                {/* Metrics Badges Grid */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '14px',
                  marginBottom: '30px'
                }}>
                  {cs.metrics.map((m, i) => (
                    <div
                      key={i}
                      style={{
                        padding: '16px 12px',
                        borderRadius: '16px',
                        background: 'var(--input-bg)',
                        border: '1px solid var(--glass-border)',
                        textAlign: 'center'
                      }}
                    >
                      <div style={{ fontSize: '1.6rem', fontWeight: '900', color: '#5B2EFF', marginBottom: '4px' }}>
                        {m.value}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTA Links */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="btn btn-primary pop-btn"
                    style={{ padding: '14px 28px', fontSize: '0.95rem' }}
                  >
                    <span>Read Full Breakdown</span>
                    <i className="fa-solid fa-arrow-right"></i>
                  </Link>
                  <Link
                    href="/book-a-call"
                    className="btn btn-outline"
                    style={{ padding: '14px 24px', fontSize: '0.95rem' }}
                  >
                    <span>Book intro Call</span>
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
