import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  X,
} from 'lucide-react';
import {
  BRAND_IDENTITY_BOARDS,
  CLIENT_BOOKS,
  CLIENT_LOGOS,
  PROJECT_CASES,
  STUDIO_CONTACT,
  type BookTitle,
  type BrandIdentityBoard,
  type ClientLogo,
  type ProjectCase,
} from '../data/studioData';

const LOGO_SCALE_CLASS: Record<ClientLogo['proportion'], string> = {
  tall: 'max-h-[78%] max-w-[66%]',
  square: 'max-h-[70%] max-w-[76%]',
  wide: 'max-h-[60%] max-w-[88%]',
};

const CATEGORIES = [
  'All',
  'Branding',
  'Websites',
  'Editorial & Book Production',
  'Corporate Design',
] as const;

export type WorksCategory = (typeof CATEGORIES)[number];

interface WorksPageProps {
  onStartProject: (preselectedService?: string) => void;
  initialCategory?: WorksCategory;
}

const EXCLUDED_WORKS_IDS = new Set<string>(['spalce-technologies']);

export function WorksPage({ onStartProject, initialCategory }: WorksPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<WorksCategory>(
    initialCategory ?? 'All'
  );
  const [activeProject, setActiveProject] = useState<ProjectCase | null>(null);
  const [selectedBook, setSelectedBook] = useState<BookTitle | null>(null);
  const [activeBrandIndex, setActiveBrandIndex] = useState<number | null>(null);

  useEffect(() => {
    setSelectedCategory(initialCategory ?? 'All');
  }, [initialCategory]);

  const activeBrandBoard: BrandIdentityBoard | null =
    activeBrandIndex !== null ? BRAND_IDENTITY_BOARDS[activeBrandIndex] ?? null : null;

  useEffect(() => {
    if (activeBrandIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveBrandIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveBrandIndex((prev) =>
          prev === null ? null : (prev + 1) % BRAND_IDENTITY_BOARDS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveBrandIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + BRAND_IDENTITY_BOARDS.length) % BRAND_IDENTITY_BOARDS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeBrandIndex]);

  useEffect(() => {
    if (activeBrandIndex === null) return;
    const len = BRAND_IDENTITY_BOARDS.length;
    const preloadTargets = [
      BRAND_IDENTITY_BOARDS[(activeBrandIndex + 1) % len],
      BRAND_IDENTITY_BOARDS[(activeBrandIndex - 1 + len) % len],
    ];
    preloadTargets.forEach((target) => {
      if (!target) return;
      const img = new Image();
      img.src = target.image;
    });
  }, [activeBrandIndex]);

  const visibleProjects = PROJECT_CASES.filter((p) => !EXCLUDED_WORKS_IDS.has(p.id));
  const websiteProjects = visibleProjects.filter((p) => p.category === 'Websites');
  const corporateProjects = visibleProjects.filter((p) => p.category === 'Corporate Design');

  const showBranding = selectedCategory === 'All' || selectedCategory === 'Branding';
  const showWebsites = selectedCategory === 'All' || selectedCategory === 'Websites';
  const showBookShowcase =
    selectedCategory === 'All' || selectedCategory === 'Editorial & Book Production';
  const showCorporate = selectedCategory === 'All' || selectedCategory === 'Corporate Design';

  const renderProjectCard = (project: ProjectCase) => (
    <button
      key={project.id}
      type="button"
      onClick={() => setActiveProject(project)}
      className="card-interactive group text-left rounded-xl border border-[#24242D] bg-[#0F0F13]/85 backdrop-blur-sm overflow-hidden flex flex-col justify-between"
    >
      <div>
        {project.image ? (
          <div className="aspect-[2/1] w-full overflow-hidden bg-[#0A0A0E] border-b border-[#1E1E26]">
            <img
              src={project.image}
              alt={`${project.client} — ${project.title}`}
              width={1200}
              height={600}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain object-center group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
        ) : (
          <div className="aspect-[2/1] w-full bg-gradient-to-br from-[#14141A] via-[#0E0E13] to-[#0A0A0E] border-b border-[#1E1E26] p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
              <span className="font-mono-tabular text-[#D9A74A]">{project.index}</span>
              <span>{project.sector}</span>
            </div>
            <div>
              <div className="font-display font-bold text-4xl sm:text-5xl text-[#D9A74A] font-mono-tabular leading-none">
                {project.metric}
              </div>
              <div className="mt-1.5 text-xs text-[#D4D4D8]">{project.metricLabel}</div>
            </div>
          </div>
        )}

        <div className="p-6">
          <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
            <span className="text-[#D9A74A] font-medium">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{project.index}</span>
          </div>
          <h3 className="text-lg font-semibold text-[#F5F4F0] mt-2 group-hover:text-[#ECC26E] transition-colors leading-snug">
            {project.client}
          </h3>
          <p className="text-xs text-[#D4D4D8] mt-0.5">{project.title}</p>
          <p className="mt-3 text-sm text-[#A1A1AA] leading-relaxed line-clamp-3">
            {project.summary}
          </p>
        </div>
      </div>

      <div className="px-6 py-4 border-t border-[#1E1E26] flex items-center justify-between text-xs font-medium text-[#D4D4D8] group-hover:text-[#ECC26E] transition-colors">
        <span>View project scope</span>
        <ArrowUpRight className="w-4 h-4" />
      </div>
    </button>
  );

  return (
    <div className="relative z-10 pt-28 sm:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Page Header */}
        <div className="pb-10 border-b border-[#24242D]">
          <p className="text-xs font-medium text-[#D9A74A]">
            Works &amp; Portfolio
          </p>
          <h1
            className="font-display font-bold text-[#F5F4F0] mt-3 leading-[1.02] max-w-3xl"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
          >
            Work built to hold up across print, screen, and shelf.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#A1A1AA] max-w-3xl leading-relaxed">
            Brand systems, corporate design, institutional websites, and published books produced
            for authors and institutions — documented with the scope and results that belong to each
            engagement.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A1A1AA]">
            <span>Branding</span>
            <span aria-hidden="true">·</span>
            <span>Websites</span>
            <span aria-hidden="true">·</span>
            <span>Editorial &amp; Book Production</span>
            <span aria-hidden="true">·</span>
            <span>Corporate Design</span>
          </div>
        </div>

        {/* Interactive Category Filter Controls */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#0F0F13]/90 border border-[#24242D] rounded-lg"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#D9A74A] text-[#0A0906]'
                      : 'text-[#A1A1AA] hover:text-[#F5F4F0]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 1. Branding — Brand Identity Systems & Selected Logos */}
        {showBranding && (
          <>
            <section
              id="brand-identity-systems"
              aria-label="Brand identity systems and visual mockups"
              className="mt-10 pt-10 border-t border-[#24242D]"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium text-[#D9A74A]">Branding</p>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F4F0] mt-2 leading-tight">
                    Brand Identity Systems &amp; Applications
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                    Logos, colour architecture, merchandise, stationery, signage, and digital
                    applications crafted as cohesive brand systems. Select any board to inspect it
                    full size.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onStartProject('Brand Identity & Visual Design')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#2C2C36] text-xs sm:text-sm font-semibold text-[#F5F4F0] hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Commission a brand identity</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                {BRAND_IDENTITY_BOARDS.map((board, index) => {
                  const isFeatured = index === 0;
                  return (
                    <button
                      key={board.id}
                      type="button"
                      onClick={() => setActiveBrandIndex(index)}
                      className={`card-interactive group text-left rounded-xl border border-[#24242D] bg-[#0F0F13]/90 overflow-hidden flex flex-col ${
                        isFeatured
                          ? 'col-span-2 md:col-span-1 lg:col-span-2 lg:row-span-2 h-full'
                          : ''
                      }`}
                    >
                      <div
                        className={`w-full overflow-hidden bg-[#0A0A0E] border-b border-[#1E1E26] ${
                          isFeatured
                            ? 'aspect-square lg:aspect-auto lg:flex-1 lg:min-h-0 flex items-center justify-center'
                            : 'aspect-square'
                        }`}
                      >
                        <img
                          src={isFeatured ? board.image : board.thumbnail}
                          alt={`${board.name} — Brand identity system`}
                          width={isFeatured ? 1024 : 560}
                          height={isFeatured ? 1024 : 560}
                          loading={index < 5 ? 'eager' : 'lazy'}
                          decoding="async"
                          className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </div>
                      <div className="px-3.5 py-3 sm:px-4 sm:py-3.5 flex items-center justify-between gap-2.5">
                        <div className="min-w-0">
                          <h3
                            className={`${
                              isFeatured ? 'text-sm sm:text-base lg:text-lg' : 'text-xs sm:text-sm'
                            } font-semibold text-[#F5F4F0] truncate group-hover:text-[#ECC26E] transition-colors`}
                          >
                            {board.name}
                          </h3>
                          <p className="mt-0.5 text-[11px] sm:text-xs text-[#A1A1AA] truncate">
                            {board.sector}
                          </p>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A1A1AA] group-hover:text-[#ECC26E] shrink-0 transition-colors" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Selected Logos & Brand Marks Showcase (Captionless Proportional Grid) */}
            <section
              id="brand-logos"
              aria-label="Selected client logos designed by Richson Creatives"
              className="mt-20 pt-16 border-t border-[#24242D]"
            >
              <div className="mb-10">
                <p className="text-xs font-medium text-[#D9A74A]">Branding</p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F4F0] mt-2 leading-tight">
                  Selected Logos
                </h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
                {CLIENT_LOGOS.map((logo) => (
                  <div
                    key={logo.id}
                    className="card-interactive group aspect-[4/3] rounded-xl border border-[#24242D] bg-[#0D0D11]/90 p-5 sm:p-6 flex items-center justify-center"
                  >
                    <img
                      src={logo.src}
                      alt={logo.name}
                      width={300}
                      height={225}
                      loading="lazy"
                      decoding="async"
                      className={`${LOGO_SCALE_CLASS[logo.proportion]} w-auto h-auto object-contain opacity-90 group-hover:opacity-100 group-hover:scale-[1.04] transition-all duration-300`}
                    />
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* 2. Websites & Digital Platforms */}
        {showWebsites && websiteProjects.length > 0 && (
          <section
            id="websites-showcase"
            aria-label="Websites and digital platforms built by Richson Creatives"
            className={`${
              selectedCategory === 'All' ? 'mt-20 pt-16' : 'mt-10 pt-10'
            } border-t border-[#24242D]`}
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#D9A74A]">Websites</p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F4F0] mt-2 leading-tight">
                  Websites &amp; Digital Platforms
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  Responsive websites, institutional platforms, and digital ecosystems engineered
                  for clarity, speed, and lasting authority.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartProject('Web Design & Digital Infrastructure')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#2C2C36] text-xs sm:text-sm font-semibold text-[#F5F4F0] hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Start a website project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {websiteProjects.map(renderProjectCard)}
            </div>
          </section>
        )}

        {/* 3. Editorial & Book Production */}
        {showBookShowcase && (
          <section
            id="published-works"
            aria-label="Published book design and production works"
            className={`${
              selectedCategory === 'All' ? 'mt-20 pt-16' : 'mt-10 pt-10'
            } border-t border-[#24242D]`}
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#D9A74A]">
                  Editorial &amp; Book Production
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F4F0] mt-2 leading-tight">
                  Books designed, formatted, and produced by Richson Creatives.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  Cover design, interior typesetting, print-ready preparation, ePub/Kindle
                  formatting, and launch artwork produced for independent authors and institutional
                  releases.
                </p>
              </div>
              <a
                href={STUDIO_CONTACT.ecosystem.libraryStore}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#2C2C36] text-xs sm:text-sm font-semibold text-[#F5F4F0] hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Richson Global Library Store</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
              {CLIENT_BOOKS.map((book) => (
                <button
                  key={book.title}
                  type="button"
                  onClick={() => setSelectedBook(book)}
                  className="group text-left flex flex-col transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="aspect-[2/3] w-full rounded-lg overflow-hidden border border-[#24242D] bg-[#14141A] group-hover:border-[#D9A74A]/70 group-hover:shadow-[0_14px_30px_-12px_rgba(217,167,74,0.25)] transition-all duration-300">
                    <img
                      src={book.thumbnail ?? book.cover}
                      alt={`${book.title} by ${book.author}`}
                      width={book.fullFrame ? 520 : 400}
                      height={book.fullFrame ? 520 : 600}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full ${
                        book.fullFrame ? 'object-contain bg-[#0A0A0E]' : 'object-cover'
                      } group-hover:scale-[1.03] transition-transform duration-500`}
                    />
                  </div>
                  <span className="mt-3 text-[11px] font-medium text-[#D9A74A]">
                    {book.category}
                  </span>
                  <h3 className="mt-0.5 text-sm font-semibold text-[#F5F4F0] leading-snug group-hover:text-[#ECC26E] transition-colors">
                    {book.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#A1A1AA]">{book.author}</p>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* 4. Corporate Design */}
        {showCorporate && corporateProjects.length > 0 && (
          <section
            id="corporate-design-showcase"
            aria-label="Corporate design projects"
            className={`${
              selectedCategory === 'All' ? 'mt-20 pt-16' : 'mt-10 pt-10'
            } border-t border-[#24242D]`}
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#D9A74A]">Corporate Design</p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F4F0] mt-2 leading-tight">
                  Corporate &amp; Institutional Design
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  High-trust visual ecosystems, collateral libraries, and campaign assets built for
                  established organisations.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartProject('Corporate Design')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#2C2C36] text-xs sm:text-sm font-semibold text-[#F5F4F0] hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Enquire about corporate design</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {corporateProjects.map(renderProjectCard)}
            </div>
          </section>
        )}

        {/* Bottom Commission CTA */}
        <div className="card-interactive mt-16 rounded-2xl border border-[#24242D] bg-[#0F0F13]/90 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#D9A74A]">Commission the studio</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F4F0] mt-2">
              Ready to build work that represents your organisation properly?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              Share your project goals and timeline. We respond with an itemised invoice proposal
              and structured delivery milestones.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onStartProject()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] transition-colors whitespace-nowrap"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={STUDIO_CONTACT.portfolioDriveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#2C2C36] text-sm font-semibold text-[#F5F4F0] hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors whitespace-nowrap"
            >
              <FolderOpen className="w-4 h-4" />
              <span>Google Drive Archive</span>
            </a>
          </div>
        </div>
      </div>

      {/* Project Detail Lightbox Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.client}
          className="fixed inset-0 z-50 bg-[#060608]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl border border-[#2A2A35] bg-[#0D0D11] overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {activeProject.image && (
              <div className="w-full bg-[#0A0A0E] overflow-hidden border-b border-[#24242D]">
                <img
                  src={activeProject.image}
                  alt={activeProject.client}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block object-contain"
                />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                    <span className="text-[#D9A74A] font-medium">{activeProject.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeProject.sector}</span>
                  </div>
                  <h3 className="font-display font-bold text-3xl text-[#F5F4F0] mt-1.5">
                    {activeProject.client}
                  </h3>
                  <p className="text-sm text-[#D4D4D8] mt-0.5">{activeProject.title}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="w-10 h-10 rounded-lg border border-[#24242D] flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F4F0] hover:border-[#D9A74A] transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="mt-5 text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                {activeProject.summary}
              </p>

              <div className="mt-6 pt-5 border-t border-[#1E1E26]">
                <h4 className="text-xs font-semibold text-[#D9A74A] uppercase tracking-wider">
                  Deliverables &amp; Scope
                </h4>
                <ul className="mt-3 grid sm:grid-cols-2 gap-2.5">
                  {activeProject.scope.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#E4E4E7]">
                      <Check className="w-4 h-4 text-[#D9A74A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#1E1E26] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-display text-2xl font-bold text-[#D9A74A] font-mono-tabular">
                    {activeProject.metric}
                  </span>
                  <span className="ml-2 text-xs text-[#A1A1AA]">{activeProject.metricLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const label = activeProject.category;
                    setActiveProject(null);
                    onStartProject(label);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D9A74A] text-[#0A0906] text-xs sm:text-sm font-semibold hover:bg-[#ECC26E] transition-colors"
                >
                  <span>Request similar project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Book Lightbox Modal */}
      {selectedBook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedBook.title}
          className="fixed inset-0 z-50 bg-[#060608]/88 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className={`w-full ${
              selectedBook.fullFrame ? 'max-w-2xl sm:grid-cols-[260px_1fr]' : 'max-w-xl sm:grid-cols-[200px_1fr]'
            } rounded-2xl border border-[#2A2A35] bg-[#0D0D11] p-6 sm:p-8 shadow-2xl grid gap-6 items-start`}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`${
                selectedBook.fullFrame ? 'aspect-square max-w-[260px] bg-[#0A0A0E]' : 'aspect-[2/3] max-w-[200px]'
              } w-full mx-auto rounded-lg overflow-hidden border border-[#24242D]`}
            >
              <img
                src={selectedBook.cover}
                alt={selectedBook.title}
                referrerPolicy="no-referrer"
                className={`w-full h-full ${selectedBook.fullFrame ? 'object-contain' : 'object-cover'}`}
              />
            </div>
            <div className="flex flex-col justify-between h-full">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs font-medium text-[#D9A74A]">{selectedBook.category}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedBook(null)}
                    aria-label="Close book preview"
                    className="w-9 h-9 rounded-lg border border-[#24242D] flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F4F0] hover:border-[#D9A74A]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F5F4F0] mt-2 leading-tight">
                  {selectedBook.title}
                </h3>
                <p className="mt-2 text-sm text-[#D4D4D8]">Author: {selectedBook.author}</p>
                {selectedBook.description && (
                  <p className="mt-3 text-sm text-[#D4D4D8]/90 leading-relaxed">
                    {selectedBook.description}
                  </p>
                )}
                <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
                  Richson Creatives production scope: {selectedBook.role}.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#1E1E26]">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBook(null);
                    onStartProject('Editorial, Writing & Digital Publishing');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D9A74A] text-[#0A0906] text-xs font-semibold hover:bg-[#ECC26E] transition-colors"
                >
                  <span>Enquire about book production</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Brand Identity Board Lightbox Modal */}
      {activeBrandBoard && activeBrandIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeBrandBoard.name} brand identity system`}
          className="fixed inset-0 z-50 bg-[#060608]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveBrandIndex(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-[#2A2A35] bg-[#0D0D11] overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#08080B] border-b border-[#24242D] flex items-center justify-center overflow-hidden min-h-0 flex-1">
              <img
                src={activeBrandBoard.image}
                alt={`${activeBrandBoard.name} — Brand identity board`}
                className="w-full h-full max-h-[72vh] object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setActiveBrandIndex(
                    (activeBrandIndex - 1 + BRAND_IDENTITY_BOARDS.length) %
                      BRAND_IDENTITY_BOARDS.length
                  )
                }
                aria-label="Previous brand identity"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#060608]/80 border border-[#F5F4F0]/15 flex items-center justify-center text-[#F5F4F0] hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveBrandIndex((activeBrandIndex + 1) % BRAND_IDENTITY_BOARDS.length)
                }
                aria-label="Next brand identity"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#060608]/80 border border-[#F5F4F0]/15 flex items-center justify-center text-[#F5F4F0] hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-4 sm:px-6 sm:py-5 flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#D9A74A]">
                  {activeBrandBoard.sector}
                </p>
                <h3 className="font-display font-bold text-2xl text-[#F5F4F0] mt-0.5 truncate">
                  {activeBrandBoard.name}
                </h3>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setActiveBrandIndex(null);
                    onStartProject('Brand Identity & Visual Design');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D9A74A] text-[#0A0906] text-xs font-semibold hover:bg-[#ECC26E] transition-colors"
                >
                  <span>Enquire</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveBrandIndex(null)}
                  aria-label="Close brand identity preview"
                  className="w-9 h-9 rounded-lg border border-[#24242D] flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F4F0] hover:border-[#D9A74A] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
