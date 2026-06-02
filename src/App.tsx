import React from 'react';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturesSection } from './components/FeaturesSection';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { ReviewSection } from './components/ReviewSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen font-sans bg-[#0a0a0a]">
        <Navbar />
        <main>
          <Hero />
          <FeaturesSection />
          <MenuSection />
          <AboutSection />
          <BookingSection />
          <ReviewSection />
          <ContactSection />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </AppProvider>
  );
}
