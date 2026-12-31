import { useCallback, useEffect, useState } from 'react';
import { KineticGridBackground } from './components/KineticGridBackground';
import { Header, type AppRoute } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingEnquiry } from './components/FloatingEnquiry';
import { HomePage } from './pages/HomePage';
import { ServiceDetailPage, ServicesOverviewPage } from './pages/ServicesPage';
import { PackagesPage } from './pages/PackagesPage';
import { WorksPage } from './pages/WorksPage';
import { AboutPage, ProcessPage } from './pages/StudioPages';
import { StartProjectPage } from './pages/StartProjectPage';
import { SERVICE_DIVISIONS, type ServiceSlug } from './data/studioData';

const VALID_SERVICE_SLUGS = new Set<string>(SERVICE_DIVISIONS.map((s) => s.slug));

function parsePathname(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/home') return { page: 'home' };
  if (clean === '/services') return { page: 'services' };
  if (clean.startsWith('/services/')) {
    const slug = clean.slice('/services/'.length);
    if (VALID_SERVICE_SLUGS.has(slug)) {
      return { page: 'service-detail', slug: slug as ServiceSlug };
    }
    return { page: 'services' };
  }
  if (clean === '/packages') return { page: 'packages' };
  if (clean === '/works' || clean === '/work' || clean === '/portfolio' || clean === '/books') {
    return { page: 'works' };
  }
  if (clean === '/process') return { page: 'process' };
  if (clean === '/about' || clean === '/about-us' || clean === '/studio') {
    return { page: 'about' };
  }
  if (clean === '/start-project' || clean === '/contact') {
    return { page: 'start-project', mode: 'request' };
  }
  if (clean === '/pay-invoice') {
    return { page: 'start-project', mode: 'pay' };
  }
  return { page: 'home' };
}

function routeToPath(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'services':
      return '/services';
    case 'service-detail':
      return `/services/${route.slug}`;
    case 'packages':
      return '/packages';
    case 'works':
      return '/works';
    case 'process':
      return '/process';
    case 'about':
      return '/about';
    case 'start-project':
      return route.mode === 'pay' ? '/pay-invoice' : '/start-project';
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parsePathname(window.location.pathname)
  );
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePathname(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    const nextPath = routeToPath(next);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const startProjectWithService = useCallback(
    (preselected?: string) => {
      if (preselected) {
        setSelectedService(preselected);
      }
      navigate({ page: 'start-project', mode: 'request' });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#060608] text-[#F5F4F0] relative">
      {/* Animated Floating Grid & Architectural Lines Background on All Pages */}
      <KineticGridBackground />

      {/* Responsive Navigation with Home, Services dropdown, Packages, Works, Process, About Us & Start a Project */}
      <Header route={route} onNavigate={navigate} />

      {/* Main Content */}
      <main className="flex-1">
        {route.page === 'home' && <HomePage onNavigate={navigate} />}
        {route.page === 'services' && (
          <ServicesOverviewPage
            onNavigate={navigate}
            onOpenEnquiry={startProjectWithService}
          />
        )}
        {route.page === 'service-detail' && (
          <ServiceDetailPage
            slug={route.slug}
            onNavigate={navigate}
            onOpenEnquiry={startProjectWithService}
          />
        )}
        {route.page === 'packages' && <PackagesPage />}
        {route.page === 'works' && (
          <WorksPage
            onStartProject={startProjectWithService}
            initialCategory={route.category}
          />
        )}
        {route.page === 'process' && (
          <ProcessPage onStartProject={startProjectWithService} />
        )}
        {route.page === 'about' && (
          <AboutPage onStartProject={startProjectWithService} />
        )}
        {route.page === 'start-project' && (
          <StartProjectPage
            initialMode={route.mode ?? 'request'}
            preselectedService={selectedService}
          />
        )}
      </main>

      {/* Global Footer with Direct Social Media Icons on All Pages */}
      <Footer onNavigate={navigate} />

      {/* Floating Bottom-Right Enquiry Trigger & Web3Forms Contact Form on All Pages */}
      <FloatingEnquiry
        isOpen={enquiryOpen}
        preselectedService={selectedService}
        onOpen={() => setEnquiryOpen(true)}
        onClose={() => setEnquiryOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}
