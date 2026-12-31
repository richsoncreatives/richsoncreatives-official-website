import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Layers, Menu, X } from 'lucide-react';
import { SERVICE_DIVISIONS, STUDIO_CONTACT, type ServiceSlug } from '../data/studioData';

export type AppRoute =
  | { page: 'home' }
  | { page: 'services' }
  | { page: 'service-detail'; slug: ServiceSlug }
  | { page: 'packages' }
  | {
      page: 'works';
      category?:
        | 'All'
        | 'Branding'
        | 'Websites'
        | 'Editorial & Book Production'
        | 'Corporate Design';
    }
  | { page: 'process' }
  | { page: 'about' }
  | { page: 'start-project'; mode?: 'request' | 'pay' };

interface HeaderProps {
  route: AppRoute;
  onNavigate: (next: AppRoute) => void;
}

export function Header({ route, onNavigate }: HeaderProps) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [brandOffset, setBrandOffset] = useState({ x: 0, y: 0 });
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const openDropdown = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesOpen(true);
  };

  const scheduleCloseDropdown = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setServicesOpen(false);
    }, 140);
  };

  const navigate = (next: AppRoute) => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
    onNavigate(next);
  };

  const isServicesActive = route.page === 'services' || route.page === 'service-detail';

  const navLinkClass = (active: boolean) =>
    `py-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-[#D9A74A] ${
      active
        ? 'text-[#F5F4F0] underline decoration-[#D9A74A] decoration-2 underline-offset-8'
        : 'text-[#A1A1AA] hover:text-[#F5F4F0]'
    }`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#060608]/94 backdrop-blur-md border-b border-[#24242D]'
          : 'bg-[#060608]/80 backdrop-blur-sm border-b border-[#24242D]/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-18 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand wordmark — Original Logo & Text with Smooth Ambient & Hover Motion */}
        <button
          type="button"
          onClick={() => navigate({ page: 'home' })}
          onPointerMove={(event) => {
            if (reducedMotionRef.current || event.pointerType !== 'mouse') return;
            const rect = event.currentTarget.getBoundingClientRect();
            const normX = (event.clientX - rect.left) / rect.width - 0.5;
            const normY = (event.clientY - rect.top) / rect.height - 0.5;
            setBrandOffset({
              x: Math.round(normX * 6 * 10) / 10,
              y: Math.round(normY * 4 * 10) / 10,
            });
          }}
          onPointerLeave={() => setBrandOffset({ x: 0, y: 0 })}
          onBlur={() => setBrandOffset({ x: 0, y: 0 })}
          className="brand-lockup flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A74A] rounded"
          aria-label="Richson Creatives home"
        >
          <span
            className="flex items-center gap-2.5 transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${brandOffset.x}px, ${brandOffset.y}px, 0)`,
            }}
          >
            <img
              src={STUDIO_CONTACT.logoSrc}
              alt="Richson Creatives emblem"
              width={32}
              height={32}
              decoding="async"
              className="brand-emblem h-8 w-auto object-contain shrink-0"
            />
            <span className="brand-wordmark font-display text-xl sm:text-2xl font-bold tracking-wide text-[#F5F4F0] whitespace-nowrap shrink-0">
              RICHSON <span className="brand-wordmark-gold text-[#D9A74A]">CREATIVES</span>
            </span>
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#A1A1AA]"
        >
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className={navLinkClass(route.page === 'home')}
          >
            Home
          </button>

          {/* Services Dropdown matching Richson Creatives 5-division structure */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={openDropdown}
            onMouseLeave={scheduleCloseDropdown}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-[#D9A74A] ${
                isServicesActive
                  ? 'text-[#F5F4F0]'
                  : 'text-[#A1A1AA] hover:text-[#F5F4F0]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-[#D9A74A]' : ''
                }`}
              />
            </button>

            {servicesOpen && (
              <div
                role="menu"
                className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[430px] z-50"
              >
                <div className="bg-[#0C0C10]/98 backdrop-blur-xl border border-[#24242D] rounded-xl shadow-2xl overflow-hidden">
                  <div className="divide-y divide-[#1D1D24]">
                    {SERVICE_DIVISIONS.map((service) => {
                      const active =
                        route.page === 'service-detail' && route.slug === service.slug;
                      return (
                        <button
                          key={service.slug}
                          type="button"
                          role="menuitem"
                          onClick={() =>
                            navigate({ page: 'service-detail', slug: service.slug })
                          }
                          className={`w-full px-5 py-3.5 text-left flex items-start gap-4 transition-colors group ${
                            active ? 'bg-[#16161D]' : 'hover:bg-[#14141A]'
                          }`}
                        >
                          <span className="font-mono-tabular text-xs font-medium text-[#D9A74A] pt-0.5 shrink-0">
                            {service.number}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-semibold text-[#F5F4F0] group-hover:text-[#ECC26E] transition-colors leading-snug">
                              {service.title}
                            </div>
                            <div className="text-xs text-[#A1A1AA] mt-0.5">
                              {service.engineLabel}
                            </div>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#A1A1AA]/50 group-hover:text-[#D9A74A] transition-colors shrink-0 mt-0.5" />
                        </button>
                      );
                    })}
                  </div>
                  <div className="border-t border-[#24242D] bg-[#0A0A0E] px-5 py-3 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigate({ page: 'services' })}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D9A74A] hover:text-[#ECC26E] transition-colors"
                    >
                      <span>All capabilities</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigate({ page: 'packages' })}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F4F0] hover:text-[#ECC26E] transition-colors"
                    >
                      <Layers className="w-3.5 h-3.5 text-[#D9A74A]" />
                      <span>Select Packages</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigate({ page: 'packages' })}
            className={navLinkClass(route.page === 'packages')}
          >
            Packages
          </button>

          <button
            type="button"
            onClick={() => navigate({ page: 'works' })}
            className={navLinkClass(route.page === 'works')}
          >
            Works
          </button>

          <button
            type="button"
            onClick={() => navigate({ page: 'process' })}
            className={navLinkClass(route.page === 'process')}
          >
            Process
          </button>

          <button
            type="button"
            onClick={() => navigate({ page: 'about' })}
            className={navLinkClass(route.page === 'about')}
          >
            About Us
          </button>
        </nav>

        {/* Zone 3: Single primary action + Mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigate({ page: 'start-project', mode: 'request' })}
            className="cta-gold-glow hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold tracking-wide bg-[#D9A74A] text-[#0A0906] rounded-lg hover:bg-[#ECC26E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ECC26E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060608]"
          >
            Start a Project
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#24242D] text-[#F5F4F0] hover:border-[#D9A74A] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A0A0E]/98 backdrop-blur-xl border-b border-[#24242D] max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="px-5 py-5 space-y-2">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                route.page === 'home'
                  ? 'bg-[#16161C] text-[#D9A74A]'
                  : 'text-[#F5F4F0] hover:bg-[#131318]'
              }`}
            >
              Home
            </button>

            <div className="rounded-lg border border-[#1E1E26] overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className={`w-full flex items-center justify-between px-3 py-3 text-base font-medium transition-colors ${
                  isServicesActive ? 'text-[#D9A74A]' : 'text-[#F5F4F0]'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobileServicesOpen ? 'rotate-180 text-[#D9A74A]' : 'text-[#A1A1AA]'
                  }`}
                />
              </button>

              {mobileServicesOpen && (
                <div className="border-t border-[#1E1E26] bg-[#07070A] divide-y divide-[#18181F]">
                  {SERVICE_DIVISIONS.map((service) => (
                    <button
                      key={service.slug}
                      type="button"
                      onClick={() =>
                        navigate({ page: 'service-detail', slug: service.slug })
                      }
                      className="w-full px-4 py-3 text-left flex items-start gap-3 hover:bg-[#13131A] transition-colors"
                    >
                      <span className="font-mono-tabular text-xs text-[#D9A74A] pt-0.5 shrink-0">
                        {service.number}
                      </span>
                      <div>
                        <div className="text-sm font-medium text-[#F5F4F0]">
                          {service.title}
                        </div>
                        <div className="text-xs text-[#A1A1AA] mt-0.5">
                          {service.engineLabel}
                        </div>
                      </div>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'services' })}
                    className="w-full px-4 py-3 text-left text-xs font-semibold text-[#D9A74A] flex items-center justify-between"
                  >
                    <span>All capabilities</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigate({ page: 'packages' })}
              className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                route.page === 'packages'
                  ? 'bg-[#16161C] text-[#D9A74A]'
                  : 'text-[#F5F4F0] hover:bg-[#131318]'
              }`}
            >
              Packages
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'works' })}
              className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                route.page === 'works'
                  ? 'bg-[#16161C] text-[#D9A74A]'
                  : 'text-[#F5F4F0] hover:bg-[#131318]'
              }`}
            >
              Works
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'process' })}
              className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                route.page === 'process'
                  ? 'bg-[#16161C] text-[#D9A74A]'
                  : 'text-[#F5F4F0] hover:bg-[#131318]'
              }`}
            >
              Process
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'about' })}
              className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                route.page === 'about'
                  ? 'bg-[#16161C] text-[#D9A74A]'
                  : 'text-[#F5F4F0] hover:bg-[#131318]'
              }`}
            >
              About Us
            </button>

            <div className="pt-3 border-t border-[#1E1E26] grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => navigate({ page: 'start-project', mode: 'request' })}
                className="cta-gold-glow w-full py-3.5 px-5 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-bold hover:bg-[#ECC26E]"
              >
                Start a Project
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'start-project', mode: 'pay' })}
                className="w-full py-3 px-5 rounded-lg border border-[#2C2C36] text-[#F5F4F0] text-sm font-semibold hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors"
              >
                Pay an Invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
