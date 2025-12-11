import React from 'react';
import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';
import { ContactHeroSection } from './components/ContactHeroSection';
import { ContactFormSection } from './components/ContactFormSection';
import { ContactInfoSection } from './components/ContactInfoSection';
import { LocationsSection } from './components/LocationsSection';

const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main>
        <ContactHeroSection />
        <ContactInfoSection />
        <ContactFormSection />
        <LocationsSection />
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;