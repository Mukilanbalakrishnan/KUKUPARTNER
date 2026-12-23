import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { lazy, Suspense } from 'react';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ScrollToTop } from './components/common/ScrollToTop';
import { SeedToLifePreloader } from './components/common/SeedToLifePreloader';
import { MainLayout } from './components/layout/MainLayout';
import { HomePage } from './pages/Home/HomePage';

const ExploreExperiencesPage = lazy(() =>
  import('./pages/Experiences/ExploreExperiencesPage').then((m) => ({
    default: m.ExploreExperiencesPage,
  }))
);
const GalleryPage = lazy(() =>
  import('./pages/Gallery/GalleryPage').then((m) => ({
    default: m.GalleryPage,
  }))
);
const FarmVisitsPage = lazy(() =>
  import('./pages/FarmVisits/FarmVisitsPage').then((m) => ({
    default: m.FarmVisitsPage,
  }))
);
const FarmStaysPage = lazy(() =>
  import('./pages/FarmStays/FarmStaysPage').then((m) => ({
    default: m.FarmStaysPage,
  }))
);
const WorkshopsPage = lazy(() =>
  import('./pages/Workshops/WorkshopsPage').then((m) => ({
    default: m.WorkshopsPage,
  }))
);
const SchoolsCollegesPage = lazy(() =>
  import('./pages/SchoolsColleges/SchoolsCollegesPage').then((m) => ({
    default: m.SchoolsCollegesPage,
  }))
);
const CorporateGroupsPage = lazy(() =>
  import('./pages/CorporateGroups/CorporateGroupsPage').then((m) => ({
    default: m.CorporateGroupsPage,
  }))
);
const CSRProjectsPage = lazy(() =>
  import('./pages/CSRProjects/CSRProjectsPage').then((m) => ({
    default: m.CSRProjectsPage,
  }))
);
const BecomePartnerPage = lazy(() =>
  import('./pages/BecomePartner/BecomePartnerPage').then((m) => ({
    default: m.BecomePartnerPage,
  }))
);
const FarmProfilePage = lazy(() =>
  import('./pages/FarmProfile/FarmProfilePage').then((m) => ({
    default: m.FarmProfilePage,
  }))
);
const ExperienceDetailsPage = lazy(() =>
  import('./pages/ExperienceDetails/ExperienceDetailsPage').then((m) => ({
    default: m.ExperienceDetailsPage,
  }))
);
const StayDetailsPage = lazy(() =>
  import('./pages/StayDetails/StayDetailsPage').then((m) => ({
    default: m.StayDetailsPage,
  }))
);
const WorkshopDetailsPage = lazy(() =>
  import('./pages/WorkshopDetails/WorkshopDetailsPage').then((m) => ({
    default: m.WorkshopDetailsPage,
  }))
);
const CSRDetailsPage = lazy(() =>
  import('./pages/CSRDetails/CSRDetailsPage').then((m) => ({
    default: m.CSRDetailsPage,
  }))
);
const AboutPage = lazy(() =>
  import('./pages/About/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/Contact/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const FAQPage = lazy(() =>
  import('./pages/FAQ/FAQPage').then((m) => ({ default: m.FAQPage }))
);
const PoliciesPage = lazy(() =>
  import('./pages/Policies/PoliciesPage').then((m) => ({
    default: m.PoliciesPage,
  }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFound/NotFoundPage').then((m) => ({
    default: m.NotFoundPage,
  }))
);

function RouteFallback() {
  return (
    <div className="container" style={{ paddingBlock: '10rem' }}>
      <p className="lead">Loading…</p>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <SeedToLifePreloader />
      <ScrollToTop />
      <MainLayout>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/experiences" element={<ExploreExperiencesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/farm-visits" element={<FarmVisitsPage />} />
            <Route path="/farm-stays" element={<FarmStaysPage />} />
            <Route path="/workshops" element={<WorkshopsPage />} />
            <Route path="/schools-colleges" element={<SchoolsCollegesPage />} />
            <Route path="/corporate-groups" element={<CorporateGroupsPage />} />
            <Route path="/csr-projects" element={<CSRProjectsPage />} />
            <Route path="/become-a-partner" element={<BecomePartnerPage />} />

            <Route path="/farms/:slug" element={<FarmProfilePage />} />
            <Route path="/experiences/:slug" element={<ExperienceDetailsPage />} />
            <Route path="/stays/:slug" element={<StayDetailsPage />} />
            <Route path="/workshops/:slug" element={<WorkshopDetailsPage />} />
            <Route path="/csr-projects/:slug" element={<CSRDetailsPage />} />

            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/policies/privacy" element={<PoliciesPage type="privacy" />} />
            <Route path="/policies/terms" element={<PoliciesPage type="terms" />} />
            <Route
              path="/policies/cancellation"
              element={<PoliciesPage type="cancellation" />}
            />
            <Route path="/policies/safety" element={<PoliciesPage type="safety" />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
