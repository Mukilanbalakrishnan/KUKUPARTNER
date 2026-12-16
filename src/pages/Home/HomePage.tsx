import { lazy, Suspense } from 'react';
import { AgricultureHero } from '../../components/homepage/Hero/AgricultureHero';

const AgriProductBanner = lazy(() =>
  import('../../components/homepage/AgriProductBanner/AgriProductBanner').then((m) => ({
    default: m.AgriProductBanner,
  }))
);
const AboutUsSection = lazy(() =>
  import('../../components/homepage/AboutUsSection').then((m) => ({
    default: m.AboutUsSection,
  }))
);
const FounderSection = lazy(() =>
  import('../../components/homepage/FounderSection').then((m) => ({
    default: m.FounderSection,
  }))
);
const ServicesSection = lazy(() =>
  import('../../components/homepage/ServicesSection').then((m) => ({
    default: m.ServicesSection,
  }))
);
const FeaturedExperiences = lazy(() =>
  import('../../components/homepage/FeaturedExperiences/FeaturedExperiences').then((m) => ({
    default: m.FeaturedExperiences,
  }))
);
const FarmExperienceJourney = lazy(() =>
  import('../../components/homepage/FarmExperienceJourney/FarmExperienceJourney').then((m) => ({
    default: m.FarmExperienceJourney,
  }))
);
const AgriculturalImpact = lazy(() =>
  import('../../components/homepage/AgriculturalImpact/AgriculturalImpact').then((m) => ({
    default: m.AgriculturalImpact,
  }))
);
const InteractiveFarmMap = lazy(() =>
  import('../../components/homepage/InteractiveFarmMap/InteractiveFarmMap').then((m) => ({
    default: m.InteractiveFarmMap,
  }))
);
const FarmGallery = lazy(() =>
  import('../../components/homepage/FarmGallery/FarmGallery').then((m) => ({
    default: m.FarmGallery,
  }))
);
const VideoSection = lazy(() =>
  import('../../components/homepage/VideoSection').then((m) => ({
    default: m.VideoSection,
  }))
);
const EditorialTestimonials = lazy(() =>
  import('../../components/homepage/EditorialTestimonials').then((m) => ({
    default: m.EditorialTestimonials,
  }))
);
const PartnerNetworkSection = lazy(() =>
  import('../../components/homepage/PartnerNetwork/PartnerNetworkSection').then((m) => ({
    default: m.PartnerNetworkSection,
  }))
);

function SectionFallback() {
  return <div style={{ minHeight: '50vh' }} aria-hidden="true" />;
}

export function HomePage() {
  return (
    <div className="home-snap-page bg-[#FAF8EF]">
      <AgricultureHero />

      <Suspense fallback={<SectionFallback />}>
        <AgriProductBanner />
      </Suspense>

      <div className="relative z-20 bg-[#f7f5ef] text-[#1b241d]">
        <Suspense fallback={<SectionFallback />}>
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
        </Suspense>
      </div>
    </div>
  );
}
