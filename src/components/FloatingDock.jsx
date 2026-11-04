"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import DesignMonksContact from './DesignMonksContact';

export default function FloatingDock({ content }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className={`sg-dock${isVisible ? ' is-visible' : ''}`} aria-hidden={!isVisible}>
        {content.leftLinks.map(({ label, link }) => <Link key={link} href={link} tabIndex={isVisible ? 0 : -1}>{label}</Link>)}
        <button type="button" onClick={() => setIsModalOpen(true)} tabIndex={isVisible ? 0 : -1}>
          {content.cta} <span aria-hidden="true">→</span>
        </button>
        {content.rightLinks.map(({ label, link }) => <Link key={link} href={link} tabIndex={isVisible ? 0 : -1}>{label}</Link>)}
      </div>
      {isModalOpen && <DesignMonksContact isModal={true} onClose={() => setIsModalOpen(false)} />}
    </>
  );
}
