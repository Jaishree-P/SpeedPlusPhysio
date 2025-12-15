import HeroSection from '@/components/sections/HeroSection';
import ServicesSection from '@/components/sections/ServicesSection';
import AboutDoctorSection from '@/components/sections/AboutDoctorSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AboutDoctorSection />
      <TestimonialsSection />
    </>
  );
}