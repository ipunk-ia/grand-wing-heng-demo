import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import BrandStatement from '@/components/BrandStatement';
import Menu from '@/components/Menu';
import SnackBox from '@/components/SnackBox';
import SpecialEvents from '@/components/SpecialEvents';
import Strip from '@/components/Strip';
import Locations from '@/components/Locations';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <BrandStatement />
      <Menu />
      <SnackBox />
      <SpecialEvents />
      <Strip />
      <Locations />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
