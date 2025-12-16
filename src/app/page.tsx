import HeroSection from '@/components/sections/HeroSection';
import AboutDoctorSection from '@/components/sections/AboutDoctorSection';
import WhyChooseUsSection from '@/components/sections/WhyChooseUsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ModalitiesSection from '@/components/sections/ModalitiesSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <AboutDoctorSection />
      <ModalitiesSection />
      <TestimonialsSection />
    </>
  );
}
