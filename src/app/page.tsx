import HeroSection from '@/components/sections/HeroSection';
import AboutDoctorSection from '@/components/sections/AboutDoctorSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ModalitiesSection from '@/components/sections/ModalitiesSection';
import AnimatedSection from '@/components/sections/AnimatedSection';

export default function Home() {
  return (
    <>
      <AnimatedSection direction="up">
        <HeroSection />
      </AnimatedSection>
      <AnimatedSection direction="left">
        <ServicesSection />
      </AnimatedSection>
      <AnimatedSection direction="right">
        <AboutDoctorSection />
      </AnimatedSection>
      <AnimatedSection direction="left">
        <ModalitiesSection />
      </AnimatedSection>
    </>
  );
}
