
import React from 'react';
import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';
import RealisationsHeroSection from './components/RealisationsHeroSection';
import ProjectsSection from './components/ProjectsSection';
import TestimonialsSection from './components/TestimonialsSection';
import CTASection from './components/CTASection';

const RealisationsPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <RealisationsHeroSection />
      <ProjectsSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default RealisationsPage;
