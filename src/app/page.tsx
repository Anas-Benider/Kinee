import Hero from '../components/Hero';
import Testimonials from '../components/Testimonials';
import Specializations from '../components/Specializations';
import Equipment from '../components/Equipment';
import Partners from '../components/Partners';
import Header from '../components/Header';
import Footer from '../components/Footer';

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
      </main>
      <Footer />
    </>
  );
}
