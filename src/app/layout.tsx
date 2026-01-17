import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { BUSINESS_INFO } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: `${BUSINESS_INFO.name} | Licensed Electrician in Plymouth, MA`,
    template: `%s | ${BUSINESS_INFO.name}`,
  },
  description: `${BUSINESS_INFO.name} - ${BUSINESS_INFO.tagline}. Professional residential and commercial electrical services in Plymouth, MA and surrounding areas. Call ${BUSINESS_INFO.phoneFormatted} for a free estimate.`,
  keywords: [
    'electrician',
    'electrical contractor',
    'Plymouth MA',
    'residential electrician',
    'commercial electrician',
    'electrical services',
    'generator installation',
    'electrical upgrades',
  ],
  openGraph: {
    title: `${BUSINESS_INFO.name} | Licensed Electrician in Plymouth, MA`,
    description: `${BUSINESS_INFO.tagline}. Professional electrical services since ${BUSINESS_INFO.established}.`,
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
