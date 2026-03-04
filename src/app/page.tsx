import Hero from '@/components/Hero';
import Testimonials from '@/components/Testimonials';
import Specializations from '@/components/Specializations';
import Equipment from '@/components/Equipment';
import Partners from '@/components/Partners';
import Contact from '@/components/Contact';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Testimonials />
        <Specializations />
        <Equipment />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
