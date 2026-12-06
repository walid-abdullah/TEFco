"use client";

import Link from 'next/link';
import BrandLogo from './BrandLogo';
import { useSitePath } from '@/lib/useSitePath';

const LIGHT_PAGES = ['/about', '/workflow', '/career', '/brand-assets'];
const textFor = (list, pathname) => list.find((item) => item.page === pathname)?.text;

function footerFor(pathname, content) {
  if (pathname === '/') return { style: 'logo' };
  if (pathname === '/pricing') return { style: 'beam', title: content.pricingTitle, text: content.pricingText };
  if (pathname === '/calculator') return { style: 'beam', title: content.calculatorTitle, text: content.calculatorText };
  if (pathname.startsWith('/case-studies')) return { style: 'word', word: content.closingWordCaseStudies };
  if (pathname.startsWith('/services')) return { style: 'word', word: textFor(content.closingWords, pathname) || content.closingWordServices };
  return {
    style: 'line',
    line: textFor(content.closingLines, pathname) || content.closingLineOtherPages,
    isLight: LIGHT_PAGES.includes(pathname),
  };
}

function Socials({ contact }) {
  const socials = [
    { href: contact.facebookUrl, label: 'Facebook', icon: 'fa-brands fa-facebook-f' },
    { href: contact.instagramUrl, label: 'Instagram', icon: 'fa-brands fa-instagram' },
    { href: contact.linkedinUrl, label: 'LinkedIn', icon: 'fa-brands fa-linkedin-in' },
    { href: contact.linkedinCompanyUrl, label: 'The Editly Foundry Co. on LinkedIn', icon: 'fa-brands fa-linkedin-in', rel: 'noopener' },
    { href: contact.youtubeUrl, label: 'YouTube', icon: 'fa-brands fa-youtube' },
    { href: `https://wa.me/${contact.whatsappNumber}`, label: 'WhatsApp', icon: 'fa-brands fa-whatsapp' },
  ];
  return (
    <div className="sg-footer-socials">
      {socials.filter((social) => social.href).map((social) => (
        <a key={social.label} href={social.href} target="_blank" rel={social.rel || 'noopener noreferrer'} aria-label={social.label}>
          <i className={social.icon} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

function Columns({ site }) {
  const { footer, contact } = site;
  const contactExtras = [
    { label: footer.emailLabel, link: `mailto:${contact.email}` },
    { label: footer.whatsappLabel, link: `https://wa.me/${contact.whatsappNumber}` },
  ];
  return footer.columns.map((column, index) => {
    const links = index === footer.columns.length - 1 ? [...column.links, ...contactExtras] : column.links;
    return (
      <div key={column.title}>
        <h3>{column.title}</h3>
        <ul>
          {links.map(({ label, link }) => (
            <li key={link}>
              {link.startsWith('/') ? <Link href={link}>{label}</Link> : <a href={link}>{label}</a>}
            </li>
          ))}
        </ul>
      </div>
    );
  });
}

function Legal({ footer }) {
  return (
    <div className="sg-footer-legal">
      <Link href="/legal/terms">{footer.termsLabel}</Link>
      <span>© {new Date().getFullYear()} {footer.copyright}</span>
      <Link href="/legal/privacy-policy">{footer.privacyLabel}</Link>
    </div>
  );
}

function FullFooter({ site }) {
  return (
    <div className="container">
      <div className="sg-footer-grid">
        <div className="sg-footer-about">
          <BrandLogo src={site.logos.darkBackgroundLogo} className="sg-footer-logo" />
          <p>{site.footer.tagline}</p>
          <Socials contact={site.contact} />
        </div>
        <Columns site={site} />
      </div>
      <Legal footer={site.footer} />
    </div>
  );
}

// Home: the whole logo, sharp at the top and melting into brand light.
function LogoFooter({ site }) {
  const logo = site.logos.darkBackgroundLogo;
  return (
    <>
      <div className="sg-footer-cta on-iris sg-band-reveal">
        <div className="container">
          <h2>{site.footer.homeTitle}<br /><span className="combination-font">{site.footer.homeAccent}</span></h2>
          <Link href="/book-a-call" className="btn btn-primary">{site.footer.homeCta} <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <div className="sg-footer-main">
        <FullFooter site={site} />
        <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
          <filter id="sg-streak" x="-20%" y="-5%" width="140%" height="110%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.0016 0.085" numOctaves="2" seed="7" />
            <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 0 0 0.5  0 0 0 0 1" result="bands" />
            <feDisplacementMap in="SourceGraphic" in2="bands" scale="130" xChannelSelector="R" yChannelSelector="B" />
            <feGaussianBlur stdDeviation="26 1.1" />
          </filter>
        </svg>
        <div className="sg-wordmark" aria-hidden="true">
          <BrandLogo src={logo} alt="" className="sg-wordmark-halo" />
          <BrandLogo src={logo} alt="" />
          <i className="sg-wordmark-glass is-soft" />
          <i className="sg-wordmark-glass is-mid" />
          <i className="sg-wordmark-glass is-deep" />
          <BrandLogo src={logo} alt="" className="sg-wordmark-streak" />
        </div>
      </div>
    </>
  );
}

// Pricing and calculator: a beam of light landing on the logo's E.
function BeamFooter({ site, title, text }) {
  return (
    <>
      <div className="sg-fbeam">
        <div className="container">
          <h2>{title}</h2>
          <p>{text}</p>
          <Link href="/book-a-call" className="sg-book-cta">{site.footer.beamCta} <span aria-hidden="true">→</span></Link>
        </div>
        <div className="sg-fbeam-art" aria-hidden="true">
          <i className="sg-fbeam-ring" />
          <i className="sg-fbeam-dome" />
          <i className="sg-fbeam-column" />
          <i className="sg-fbeam-mark" />
        </div>
      </div>
      <div className="sg-footer-main"><FullFooter site={site} /></div>
    </>
  );
}

// Services and case studies: a card with one large word lit from below.
function WordFooter({ site, word }) {
  return (
    <div className="sg-fword">
      <div className="sg-fword-card">
        <div className="sg-fword-top">
          <Columns site={site} />
          <div className="sg-fword-side">
            <BrandLogo src={site.logos.darkBackgroundLogo} className="sg-footer-logo" />
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            <Socials contact={site.contact} />
            <Link href="/book-a-call" className="sg-link">{site.footer.startProjectLabel} <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <div className="sg-fword-big" style={{ '--chars': word.length }} aria-hidden="true">
          <span>{word}</span>
          <span className="sg-fword-blur">{word}</span>
        </div>
      </div>
      <div className="container"><Legal footer={site.footer} /></div>
    </div>
  );
}

// Everything else: small logo and contact, then one large sentence.
function LineFooter({ site, line, isLight, pathname }) {
  return (
    <div className="sg-fline">
      <div className="sg-fline-smoke" aria-hidden="true" />
      <div className="container">
        <div className="sg-fline-top">
          <BrandLogo src={isLight ? site.logos.lightBackgroundLogo : site.logos.darkBackgroundLogo} className="sg-footer-logo" />
          <div className="sg-fline-contact">
            <span>{site.footer.queriesLabel}</span>
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            <Socials contact={site.contact} />
          </div>
        </div>
        <div className="sg-fline-links"><Columns site={site} /></div>
      </div>
      <div className="sg-fline-big">
        <Link href={pathname === '/book-a-call' ? '/contact' : '/book-a-call'} style={{ '--chars': line.length }}>{line}</Link>
      </div>
      <div className="container"><Legal footer={site.footer} /></div>
    </div>
  );
}

export default function Footer({ site }) {
  const pathname = useSitePath();
  const { style, title, text, word, line, isLight } = footerFor(pathname, site.footer);

  return (
    <footer className={`sg-footer is-${style}${isLight ? ' is-light' : ' on-ink'}`}>
      {style === 'logo' && <LogoFooter site={site} />}
      {style === 'beam' && <BeamFooter site={site} title={title} text={text} />}
      {style === 'word' && <WordFooter site={site} word={word} />}
      {style === 'line' && <LineFooter site={site} line={line} isLight={isLight} pathname={pathname} />}
    </footer>
  );
}
