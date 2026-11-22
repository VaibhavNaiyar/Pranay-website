import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Catalogue from '@/components/sections/Catalogue';
import KnitPatterns from '@/components/ui/KnitPatterns';
import { WhatsAppFab } from '@/components/ui/WhatsApp';
import { families, site, type FamilyId } from '@/lib/content';

export const metadata: Metadata = {
  title: `Fabrics · ${site.name}`,
  description: `The full range of knitted fabrics from ${site.name}: cotton, polyester cotton and polyester constructions, knitted, dyed and finished in ${site.city}.`,
};

/**
 * The full range, dealt out as a table of cards. Same header and footer as
 * the home page. `?family=cotton` (used by the footer's range links) opens
 * the page already showing one family.
 */
export default async function FabricsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { family } = await searchParams;
  const initial = families.some((f) => f.id === family) ? (family as FamilyId) : 'all';

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <KnitPatterns />
      <Header />
      <main id="main">
        <Catalogue initial={initial} />
      </main>
      <WhatsAppFab />
      <Footer />
    </>
  );
}
