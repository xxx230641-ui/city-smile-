import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { BookingSection } from './components/BookingSection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationContactSection } from './components/LocationContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Language } from './utils/booking';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [selectedService, setSelectedService] = useState<string>('');

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'سيتي سمايل لطب الأسنان | City Smile for Dentistry'
        : 'City Smile for Dentistry | سيتي سمايل لطب الأسنان';
  }, [lang]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleSelectService = (serviceKey: string) => {
    setSelectedService(serviceKey);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#163B27]">
        <Navbar lang={lang} onToggleLang={handleToggleLang} />
        <main className="flex-1">
          <HeroSection lang={lang} />
          <AboutSection lang={lang} />
          <ServicesSection lang={lang} onSelectService={handleSelectService} />
          <GallerySection lang={lang} />
          <WhyChooseSection lang={lang} />
          <BookingSection lang={lang} preselectedService={selectedService} />
          <ReviewsSection lang={lang} />
          <LocationContactSection lang={lang} />
        </main>
        <Footer lang={lang} />
        <FloatingWhatsAppButton lang={lang} />
      </div>
    </MotionConfig>
  );
}
