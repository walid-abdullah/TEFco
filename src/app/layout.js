import "./globals.css";
import "./brand.css";
import ClientScripts from "@/components/ClientScripts";
import LayoutWrapper from "@/components/LayoutWrapper";
import PromoBanner from "@/components/PromoBanner";

import { client } from '@/sanity/client';
import { getContent } from '@/lib/content';
import { SITE_URL } from '@/lib/site';


import { GLOBAL_META, ORGANIZATION } from '@/lib/seoData';

// Edits made in the Admin appear within a minute on every page.
export const revalidate = 60;

// A CMS outage must degrade to defaults, never take the whole site down.
async function fetchOrNull(query) {
  try {
    return await client.fetch(query);
  } catch (error) {
    console.error('Sanity fetch failed:', error);
    return null;
  }
}

export async function generateMetadata() {
  const site = await getContent('siteContent');
  const { favicon, shareImage } = site.logos;

  return {
    metadataBase: new URL(SITE_URL),
    title: GLOBAL_META.siteTitle,
    description: GLOBAL_META.siteDescription,
    icons: favicon.startsWith('http') ? { icon: favicon, apple: favicon } : undefined,
    openGraph: { title: GLOBAL_META.siteTitle, description: GLOBAL_META.siteDescription, type: 'website', siteName: ORGANIZATION.name, url: SITE_URL, images: [{ url: shareImage }] },
    twitter: { card: 'summary_large_image', title: GLOBAL_META.siteTitle, description: GLOBAL_META.siteDescription, images: [shareImage] },
  };
}

import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

export default async function RootLayout({ children }) {
  const site = await getContent('siteContent');
  const bannerSettings = await fetchOrNull(`*[_type == "promoBanner"][0]`);

  const orgLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: ORGANIZATION.name,
    url: ORGANIZATION.url,
    logo: ORGANIZATION.logo,
    email: site.contact.email,
    telephone: `+${site.contact.whatsappNumber}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: ORGANIZATION.address.street,
      addressLocality: ORGANIZATION.address.locality,
      addressRegion: ORGANIZATION.address.region,
      postalCode: ORGANIZATION.address.postalCode,
      addressCountry: 'US'
    },
    areaServed: ORGANIZATION.areaServed,
    founder: {
      '@type': 'Person',
      name: ORGANIZATION.founder.name,
      url: ORGANIZATION.founder.url,
      jobTitle: ORGANIZATION.founder.jobTitle,
      sameAs: ORGANIZATION.founder.sameAs
    },
    sameAs: ORGANIZATION.sameAs
  };

  const websiteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: ORGANIZATION.name,
    url: ORGANIZATION.url
  };

  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600;700&family=Geist:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />

        {/* Organization and website structured data. Breadcrumbs are per page, in LayoutWrapper. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }} />
      </head>
      <body>
        <PromoBanner banner={bannerSettings} />
        <ClientScripts />
        <LayoutWrapper site={site}>{children}</LayoutWrapper>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
