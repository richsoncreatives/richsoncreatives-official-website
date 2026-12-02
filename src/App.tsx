import { useCallback, useEffect, useState } from 'react';
import { KineticGridBackground } from './components/KineticGridBackground';
import { Header, type AppRoute } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingEnquiry } from './components/FloatingEnquiry';
import { HomePage } from './pages/HomePage';
import { ServiceDetailPage, ServicesOverviewPage } from './pages/ServicesPage';
import { WorksPage } from './pages/WorksPage';
import { AboutPage, BooksPage, ProcessPage } from './pages/StudioPages';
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
  if (clean === '/works' || clean === '/work' || clean === '/portfolio') {
    return { page: 'works' };
  }
  if (clean === '/books') return { page: 'books' };
  if (clean === '/process') return { page: 'process' };
  if (clean === '/about' || clean === '/studio') return { page: 'about' };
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
    case 'works':
      return '/works';
    case 'books':
      return '/books';
    case 'process':
      return '/process';
    case 'about':
      return '/about';
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parsePathname(window.location.pathname)
  );
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryService, setEnquiryService] = useState('');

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

  const openEnquiry = useCallback((preselectedService?: string) => {
    if (preselectedService) {
      setEnquiryService(preselectedService);
    }
    setEnquiryOpen(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#060608] text-[#F5F4F0] relative">
      {/* Animated Floating Grid & Architectural Lines Background on All Pages */}
      <KineticGridBackground />

      {/* Responsive 3-Zone Navigation with Services Dropdown */}
      <Header route={route} onNavigate={navigate} onOpenEnquiry={openEnquiry} />

      {/* Main Content */}
      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage onNavigate={navigate} onOpenEnquiry={openEnquiry} />
        )}
        {route.page === 'services' && (
          <ServicesOverviewPage onNavigate={navigate} onOpenEnquiry={openEnquiry} />
        )}
        {route.page === 'service-detail' && (
          <ServiceDetailPage
            slug={route.slug}
            onNavigate={navigate}
            onOpenEnquiry={openEnquiry}
          />
        )}
        {route.page === 'works' && <WorksPage onOpenEnquiry={openEnquiry} />}
        {route.page === 'books' && <BooksPage onOpenEnquiry={openEnquiry} />}
        {route.page === 'process' && <ProcessPage onOpenEnquiry={openEnquiry} />}
        {route.page === 'about' && <AboutPage onOpenEnquiry={openEnquiry} />}
      </main>

      {/* Global Footer with Direct Social Media Icons on All Pages */}
      <Footer onNavigate={navigate} onOpenEnquiry={openEnquiry} />

      {/* Floating Bottom-Right Enquiry Trigger & Contact Form on All Pages */}
      <FloatingEnquiry
        isOpen={enquiryOpen}
        preselectedService={enquiryService}
        onOpen={() => setEnquiryOpen(true)}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
}
