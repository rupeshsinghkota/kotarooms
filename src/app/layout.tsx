import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Suspense } from "react";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://kotarooms.vercel.app'), // Update with your actual domain
  title: {
    default: 'KotaRooms | Find Best Hostels & PGs in Kota - Zero Brokerage',
    template: '%s | KotaRooms'
  },
  description: 'Find verified student hostels, PGs, and flats in Kota near Allen, Resonance, Motion. Direct owner contact. Zero brokerage. 100% verified properties.',
  keywords: [
    'Kota hostels',
    'Kota PG',
    'rooms in Kota',
    'student accommodation Kota',
    'hostel near Allen Kota',
    'PG near Resonance Kota',
    'flats in Kota',
    'zero brokerage Kota',
    'verified hostels Kota',
    'boys hostel Kota',
    'girls PG Kota'
  ],
  authors: [{ name: 'KotaRooms' }],
  creator: 'KotaRooms',
  publisher: 'KotaRooms',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://kotarooms.vercel.app',
    siteName: 'KotaRooms',
    title: 'KotaRooms | Find Best Hostels & PGs in Kota - Zero Brokerage',
    description: 'Find verified student hostels, PGs, and flats in Kota near Allen, Resonance, Motion. Direct owner contact. Zero brokerage. 100% verified properties.',
    images: [
      {
        url: '/og-image.png', // You'll need to add this image
        width: 1200,
        height: 630,
        alt: 'KotaRooms - Student Accommodation in Kota',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KotaRooms | Find Best Hostels & PGs in Kota - Zero Brokerage',
    description: 'Find verified student hostels, PGs, and flats in Kota near Allen, Resonance, Motion. Direct owner contact. Zero brokerage.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code', // Add your Google Search Console verification
    // yandex: 'your-yandex-verification-code',
    // bing: 'your-bing-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} font-sans antialiased flex flex-col min-h-screen`}
      >
        <Header />
        <main className="flex-1 pt-16 md:pt-20"> {/* Added padding-top to account for fixed header */}
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
            {children}
          </Suspense>
        </main>
        <Footer />
      </body>
    </html>
  );
}
