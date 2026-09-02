import SmoothScroll from './components/SmoothScroll';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import CollectionsSection from './components/CollectionsSection';
import ReelsSection from './components/ReelsSection';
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
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <CollectionsSection />
        <ReelsSection />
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

