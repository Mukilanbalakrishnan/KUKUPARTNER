import { AboutUsSection } from '../../components/homepage/AboutUsSection';
import { AgriProductBanner } from '../../components/homepage/AgriProductBanner/AgriProductBanner';
import { AgriculturalImpact } from '../../components/homepage/AgriculturalImpact/AgriculturalImpact';
import { EditorialTestimonials } from '../../components/homepage/EditorialTestimonials';
import { FarmExperienceJourney } from '../../components/homepage/FarmExperienceJourney/FarmExperienceJourney';
import { FarmGallery } from '../../components/homepage/FarmGallery/FarmGallery';
import { FeaturedExperiences } from '../../components/homepage/FeaturedExperiences/FeaturedExperiences';
import { FounderSection } from '../../components/homepage/FounderSection';
import { AgricultureHero } from '../../components/homepage/Hero/AgricultureHero';
import { InteractiveFarmMap } from '../../components/homepage/InteractiveFarmMap/InteractiveFarmMap';
import { PartnerNetworkSection } from '../../components/homepage/PartnerNetwork/PartnerNetworkSection';
import { ServicesSection } from '../../components/homepage/ServicesSection';
import { VideoSection } from '../../components/homepage/VideoSection';

export function HomePage() {
  return (
    <div className="home-snap-page bg-[#FAF8EF]">
      <AgricultureHero />

      <AgriProductBanner />

      <div className="relative z-20 bg-[#f7f5ef] text-[#1b241d]">
        <AboutUsSection />
        <FounderSection />
        <div id="services">
          <ServicesSection />
        </div>
        <FeaturedExperiences />
        <div id="farm-experience-journey">
          <FarmExperienceJourney />
        </div>
        <AgriculturalImpact />
        <InteractiveFarmMap />
        <div id="farm-gallery">
          <FarmGallery />
        </div>
        <VideoSection />
        <EditorialTestimonials />
        <PartnerNetworkSection />
      </div>
    </div>
  );
}
