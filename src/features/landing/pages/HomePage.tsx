import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { PopularRoutes } from '../components/PopularRoutes';
import { StationsSection } from '../components/StationsSection';
import { HowBookingWorks } from '../components/HowBookingWorks';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { CTASection } from '../components/CTASection';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <HeroSection />
      <WhyChooseUs />
      <PopularRoutes />
      <StationsSection />
      <HowBookingWorks />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
};
