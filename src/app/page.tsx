import HeroSection from '@/components/sections/HeroSection';
import AboutDoctorSection from '@/components/sections/AboutDoctorSection';
import AnimatedSection from '@/components/sections/AnimatedSection';
import BranchesSection from '@/components/sections/BranchesSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <AnimatedSection>
        <BranchesSection />
      </AnimatedSection>
      <AnimatedSection>
        <AboutDoctorSection />
      </AnimatedSection>
    </>
  );
}
