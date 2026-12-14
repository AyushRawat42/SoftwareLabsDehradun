import type { Metadata } from 'next';
import CaseStudiesSection from '@/components/home/CaseStudiesSection';
import ComparisonSection from '@/components/home/ComparisonSection';
import FaqSection from '@/components/home/FaqSection';
import FinalCtaSection from '@/components/home/FinalCtaSection';
import HeroSection from '@/components/home/HeroSection';
import JsonLdSchema from '@/components/home/JsonLdSchema';
import ProcessSection from '@/components/home/ProcessSection';
import ServicesSection from '@/components/home/ServicesSection';

const siteUrl = 'https://www.thesoftwarelab.in';
const pageTitle = 'Software Lab | Engineering-Led SEO, AEO & Search Performance Agency';
const pageDescription = 'Software Lab fixes technical SEO, AI search (AEO) visibility, conversion tracking, and site speed directly in code. Flat retainers for high-intent growth.';
const socialImage = `${siteUrl}/opengraph-image`;

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: siteUrl },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Software Lab',
    title: pageTitle,
    description: pageDescription,
    images: [{ url: socialImage, alt: 'Software Lab search performance services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: [socialImage],
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLdSchema />
      <main id="main-content">
        <HeroSection />
        <ComparisonSection />
        <ServicesSection />
        <CaseStudiesSection />
        <ProcessSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
    </>
  );
}
