import SmoothScroll from './components/SmoothScroll';
import TopBarTicker from './components/TopBarTicker';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import CollectionsSection from './components/CollectionsSection';
import CategorySection from './components/CategorySection';
import CraftsmanshipSection from './components/CraftsmanshipSection';
import WhyUsSection from './components/WhyUsSection';
import EditorialSection from './components/EditorialSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <SmoothScroll>
      <TopBarTicker />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <CollectionsSection />
        <CategorySection />
        <CraftsmanshipSection />
        <WhyUsSection />
        <EditorialSection />
        <TestimonialsSection />
        <FaqSection />
      </main>
      <Footer />
    </SmoothScroll>
  );
}

