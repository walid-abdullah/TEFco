import "./globals.css";
import "./brand.css";
import ClientScripts from "@/components/ClientScripts";
import LayoutWrapper from "@/components/LayoutWrapper";
import PromoBanner from "@/components/PromoBanner";

import { client, urlFor } from '@/sanity/client';
import { SITE_URL } from '@/lib/site';


import { KEYWORDS, GLOBAL_META, ORGANIZATION } from '@/lib/seoData';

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
  const settings = await fetchOrNull(`*[_type == "globalSettings"][0]`);
  const siteUrl = SITE_URL;

  const seoTitle = settings?.seoTitle || GLOBAL_META.siteTitle;
  const seoDescription = settings?.seoDescription || GLOBAL_META.siteDescription;
  const seoKeywords = settings?.seoKeywords ? settings.seoKeywords.split(',').map(k => k.trim()) : KEYWORDS;

  const metadata = {
    metadataBase: new URL(siteUrl),
    title: seoTitle,
    description: seoDescription,
    keywords: seoKeywords,
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      type: 'website',
      siteName: ORGANIZATION.name,
      url: siteUrl,
      images: [{ url: settings?.seoImage ? urlFor(settings.seoImage).url() : GLOBAL_META.ogImage }]
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: seoDescription,
      images: [settings?.seoImage ? urlFor(settings.seoImage).url() : GLOBAL_META.ogImage]
    }
  };

  return metadata;
}

import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

export default async function RootLayout({ children }) {
  const settings = await fetchOrNull(`*[_type == "globalSettings"][0]`);
  const bannerSettings = await fetchOrNull(`*[_type == "promoBanner"][0]`);

  const orgLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: ORGANIZATION.name,
    url: ORGANIZATION.url,
    logo: ORGANIZATION.logo,
    email: ORGANIZATION.email,
    telephone: ORGANIZATION.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: ORGANIZATION.address.street,
      addressLocality: ORGANIZATION.address.locality,
      addressRegion: ORGANIZATION.address.region,
      postalCode: ORGANIZATION.address.postalCode,
      addressCountry: 'US'
    },
    areaServed: ORGANIZATION.areaServed,
    founder: { '@type': 'Person', name: ORGANIZATION.founder.name, sameAs: ORGANIZATION.founder.url },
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
        <meta name="google-site-verification" content="397bc2b4bbbb7f90" />

        {/* Organization and website structured data. Breadcrumbs are per page, in LayoutWrapper. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }} />
      </head>
      <body>
        {settings?.primaryColor && (
          <style dangerouslySetInnerHTML={{__html: `
            :root {
              --primary: ${settings.primaryColor};
              --accent-blue: ${settings.primaryColor};
              --accent-orange: ${settings.accentColor || '#F2994A'};
            }
          `}} />
        )}
        <PromoBanner banner={bannerSettings} />
        <ClientScripts />
        <LayoutWrapper settings={settings}>{children}</LayoutWrapper>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
