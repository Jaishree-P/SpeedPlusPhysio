import HeroSection from '@/components/sections/HeroSection';
import AboutDoctorSection from '@/components/sections/AboutDoctorSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ModalitiesSection from '@/components/sections/ModalitiesSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AboutDoctorSection />
      <ModalitiesSection />
      <TestimonialsSection />
    </>
  );
}
