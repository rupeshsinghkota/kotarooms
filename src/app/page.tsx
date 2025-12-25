import AreaGrid from '@/components/AreaGrid';
import Hero from '@/components/Hero';
import Script from 'next/script';

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "KotaRooms",
    "description": "Find verified student hostels, PGs, and flats in Kota near Allen, Resonance, Motion. Direct owner contact. Zero brokerage.",
    "url": "https://kotarooms.vercel.app",
    "telephone": "+918000421913",
    "email": "support@kotarooms.in",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Kota",
      "addressRegion": "Rajasthan",
      "addressCountry": "IN"
    },
    "areaServed": {
      "@type": "City",
      "name": "Kota"
    }
  };

  return (
    <>
      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="flex flex-col min-h-screen">
        <Hero />
        <AreaGrid />
      </main>
    </>
  );
}
