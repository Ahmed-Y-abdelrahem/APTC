'use client';
import HeroIntro from '../../src/app/(routes)/home/sections/HeroIntro';
import AboutSection from '../../src/app/(routes)/home/sections/AboutSection';
import ServicesSection from '../../src/app/(routes)/home/sections/ServicesSection';
import WhyChooseUsSection from '../../src/app/(routes)/home/sections/WhyChooseUsSection';
import CTASection from '../../src/app/(routes)/home/sections/CTASection';
import HeroScene from './(routes)/home/HeroScene';


export default function HomePage() {
  return (
    <main>
      {/* Hero Scene - البطل الرئيسي */}
      <section id="home" className="relative mt-18">
      <HeroScene>
        <HeroIntro />
      </HeroScene>
      </section>
      {/* باقي الأقسام */}
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <CTASection />
    </main>
  );
}