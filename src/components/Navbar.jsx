"use client";

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import BrandLogo from './BrandLogo';

// The bar is glass, so its text and logo follow whatever full-width section sits behind it.
function isDarkBehind(x, y) {
  const minWidth = window.innerWidth * 0.7;
  for (const element of document.elementsFromPoint(x, y)) {
    if (element.closest('#navbar') || element.getBoundingClientRect().width < minWidth) continue;
    if (element.matches('.on-ink, .on-iris')) return true;
    const style = getComputedStyle(element);
    if (style.backgroundImage.includes('gradient')) return Boolean(element.closest('.on-ink, .on-iris'));
    const [r, g, b, alpha = 1] = (style.backgroundColor.match(/[\d.]+/g) || []).map(Number);
    if (alpha > 0.5) return 0.299 * r + 0.587 * g + 0.114 * b < 128;
  }
  return false;
}

export default function Navbar({ site }) {
  const { menu, logos } = site;
  const links = menu.links;
  const serviceItems = menu.serviceLinks;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isOnDark, setIsOnDark] = useState(true);
  const barRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const bar = barRef.current.getBoundingClientRect();
      setIsOnDark(isDarkBehind(bar.left + bar.width / 2, bar.top + bar.height / 2));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    schedule();
    // A new page can finish laying out just after the route changes.
    const settle = setTimeout(schedule, 500);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settle);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const closeMenus = () => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  };

  const linkClass = (active) => `sg-nav-link${active ? ' is-active' : ''}`;

  return (
    <header className={`sg-nav${isOnDark ? ' is-on-dark' : ''}`} id="navbar">
      <div className="sg-nav-bar" ref={barRef}>
        <Link href="/" className="sg-brand" onClick={closeMenus} aria-label="The Editly Foundry Co. home">
          <BrandLogo src={logos.lightBackgroundLogo} alt="" className="sg-brand-light" />
          <BrandLogo src={logos.darkBackgroundLogo} alt="" className="sg-brand-dark" />
        </Link>

        <nav className="sg-nav-links" aria-label="Main">
          <Link href="/work" className={linkClass(pathname === '/work')}>Work</Link>
          <div
            className={`sg-nav-services${isServicesOpen ? ' is-open' : ''}`}
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
            onFocus={() => setIsServicesOpen(true)}
            onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setIsServicesOpen(false); }}
          >
            <Link href="/services" className={linkClass(pathname?.startsWith('/services'))} onClick={closeMenus} aria-haspopup="true" aria-expanded={isServicesOpen}>
              {menu.servicesLabel} <i className="fa-solid fa-chevron-down" aria-hidden="true" />
            </Link>
            <div className="sg-mega">
              <div className="sg-mega-grid">
                {serviceItems.map((item) => (
                  <Link key={item.link} href={item.link} className="sg-mega-item" onClick={closeMenus}>{item.label}</Link>
                ))}
                <Link href="/services" className="sg-mega-all" onClick={closeMenus}>{menu.allServicesLabel} <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>
          {links.slice(1).map((link) => (
            <Link key={link.link} href={link.link} className={linkClass(pathname === link.link)}>{link.label}</Link>
          ))}
        </nav>

        <div className="sg-nav-actions">
          <Link href="/book-a-call" className="btn btn-primary sg-nav-cta">{menu.cta}</Link>
          <button
            type="button"
            className="sg-nav-toggle"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            <i className={isMobileMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars-staggered'} aria-hidden="true" />
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="sg-mobile-menu">
          <nav aria-label="Mobile">
            {links.map((link) => (
              <Link key={link.link} href={link.link} onClick={closeMenus}>{link.label}</Link>
            ))}
            <Link href="/services" onClick={closeMenus}>{menu.servicesLabel}</Link>
          </nav>
          <div className="sg-mobile-services">
            {serviceItems.map((item) => (
                  <Link key={item.link} href={item.link} onClick={closeMenus}>{item.label}</Link>
            ))}
          </div>
          <Link href="/book-a-call" className="btn btn-primary" onClick={closeMenus}>Book a call</Link>
        </div>
      )}
    </header>
  );
}
