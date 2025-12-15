import HeroSection from '@/components/sections/HeroSection';
import AboutDoctorSection from '@/components/sections/AboutDoctorSection';
import AnimatedSection from '@/components/sections/AnimatedSection';
import ServicesSection from '@/components/sections/ServicesSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import WhyChooseUsSection from '@/components/sections/WhyChooseUsSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <AnimatedSection>
        <WhyChooseUsSection />
      </AnimatedSection>
      <AnimatedSection>
        <ServicesSection />
      </AnimatedSection>
      <AnimatedSection>
        <AboutDoctorSection />
      </AnimatedSection>
      <AnimatedSection>
        <TestimonialsSection />
      </AnimatedSection>
    </>
  );
}
