import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Products } from '@/components/products';
import { Services } from '@/components/services';
import { Testimonials } from '@/components/testimonials';
import { About } from '@/components/about';
import { CTA } from '@/components/cta';
import { Contact } from '@/components/contact';
import { Footer } from '@/components/footer';
import { FloatingWhatsApp } from '@/components/floating-whatsapp';
import { PageBackground } from '@/components/page-background';

export default function Home() {
  return (
    <main className="relative isolate min-h-screen bg-background">
      <PageBackground />
      <div className="relative z-10">
        <Header />
        <Hero />
        <Products />
        <Services />
        <About />
        <Testimonials />
        <CTA />
        <Contact />
        <Footer />
      </div>
      <FloatingWhatsApp />
    </main>
  );
}
