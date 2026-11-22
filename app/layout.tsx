import type { Metadata } from 'next';
import { Bricolage_Grotesque, Manrope } from 'next/font/google';
import { site } from '@/lib/content';
import ExtensionNoise from '@/components/dev/ExtensionNoise';
import CleanHashLinks from '@/components/fx/CleanHashLinks';
import './globals.css';

// Manrope for reading: clean and open at small sizes. Bricolage Grotesque
// for headings, figures and the name: a grotesque with a little hand in it,
// which suits a mill that makes things rather than a software brand.
const sans = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});
const display = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${site.name} · ${site.tagline}, ${site.city}`,
  description: site.description,
  openGraph: {
    title: `${site.name} · ${site.tagline}`,
    description: site.description,
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        <ExtensionNoise />
        <CleanHashLinks />
        {children}
      </body>
    </html>
  );
}
