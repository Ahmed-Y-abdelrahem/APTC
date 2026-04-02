import ServicesHero from './sections/ServicesHero';
import ServicesOverview from './sections/ServicesOverview';
import CoreServices from './sections/CoreServices';
import ProcessSection from './sections/ProcessSection';
import IndustriesSection from './sections/IndustriesSection';
import WhyChooseAPTC from './sections/WhyChooseAPTC';
import CTASection from './sections/CTASection';

const ServicesPage = () => {
  return (
    <>
      <ServicesHero />
      <ServicesOverview />
      <CoreServices />
      <ProcessSection />
      <IndustriesSection />
      <WhyChooseAPTC />
      <CTASection />
    </>
  );
};

export default ServicesPage;