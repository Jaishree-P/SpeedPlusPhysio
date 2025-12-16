import HeroSection from '@/components/sections/HeroSection';
import AboutDoctorSection from '@/components/sections/AboutDoctorSection';
import AnimatedSection from '@/components/sections/AnimatedSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ModalitiesSection from '@/components/sections/ModalitiesSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <AnimatedSection direction="left">
        <ServicesSection />
      </AnimatedSection>
      <AnimatedSection direction="right">
        <ModalitiesSection />
      </AnimatedSection>
      <AnimatedSection direction="left">
        <AboutDoctorSection />
      </AnimatedSection>
    </>
  );
}
