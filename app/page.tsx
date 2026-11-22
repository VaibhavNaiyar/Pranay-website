import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

import Hero from '@/components/sections/Hero';
import Promises from '@/components/sections/Promises';
import Capabilities from '@/components/sections/Capabilities';
import Constructions from '@/components/sections/Constructions';
import Process from '@/components/sections/Process';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Marquee from '@/components/sections/Marquee';

import KnitPatterns from '@/components/ui/KnitPatterns';
import { WhatsAppFab } from '@/components/ui/WhatsApp';

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <KnitPatterns />
      <Header />

      {/* order is mirrored by lib/sections.ts, which drives the nav */}
      <main id="main">
        <Hero />
        <Promises />
        <Capabilities />
        <Constructions />
        <Process />
        <About />
        <Contact />
      </main>

      <Marquee />
      <WhatsAppFab />
      <Footer />
    </>
  );
}
