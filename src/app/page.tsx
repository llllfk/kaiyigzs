import Navbar from '@/components/Navbar';
import RevealRoot from '@/components/RevealRoot';
import { ScrollProgress } from '@/components/motion';
import Hero from '@/components/Hero';
import SystemShowcase from '@/components/SystemShowcase';
import Stats from '@/components/Stats';
import Audience from '@/components/Audience';
import Flow from '@/components/Flow';
import Capabilities from '@/components/Capabilities';
import Integrations from '@/components/Integrations';
import Cases from '@/components/Cases';
import Deliverables from '@/components/Deliverables';
import Engagement from '@/components/Engagement';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import MobileBar from '@/components/MobileBar';

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <RevealRoot />
      <Navbar />
      <main>
        <Hero />
        <SystemShowcase />
        <Stats />
        <Audience />
        <Capabilities />
        <Integrations />
        <Cases />
        <Flow />
        <Deliverables />
        <Engagement />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
