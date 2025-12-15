import HeroSection from '@/components/sections/HeroSection';
import AboutDoctorSection from '@/components/sections/AboutDoctorSection';
import AnimatedSection from '@/components/sections/AnimatedSection';
import ServicesSection from '@/components/sections/ServicesSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <AnimatedSection>
        <ServicesSection />
      </AnimatedSection>
      <AnimatedSection>
        <AboutDoctorSection />
      </AnimatedSection>
    </>
  );
}
