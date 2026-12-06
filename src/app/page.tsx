import Navbar from '@/components/Navbar';
import RevealRoot from '@/components/RevealRoot';
import { ScrollProgress } from '@/components/motion';
import Hero from '@/components/Hero';
import SystemShowcase from '@/components/SystemShowcase';
import Audience from '@/components/Audience';
import Scope from '@/components/Scope';
import Integrations from '@/components/Integrations';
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
        <Scope />
        <SystemShowcase />
        <Audience />
        <Integrations />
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
