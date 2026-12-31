import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  PROJECT_CASES,
  SERVICE_DIVISIONS,
  STUDIO_CONTACT,
  type ServiceSlug,
} from '../data/studioData';
import type { AppRoute } from '../components/Header';

interface ServicesOverviewProps {
  onNavigate: (next: AppRoute) => void;
  onOpenEnquiry: (preselectedService?: string) => void;
}

export function ServicesOverviewPage({ onNavigate, onOpenEnquiry }: ServicesOverviewProps) {
  return (
    <div className="relative z-10 pt-28 sm:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Page Header */}
        <div className="max-w-3xl pb-12 border-b border-[#24242D]">
          <p className="text-xs font-medium text-[#D9A74A]">
            Capabilities · Five specialist divisions
          </p>
          <h1
            className="font-display font-bold text-[#F5F4F0] mt-3 leading-[1.02]"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
          >
            Four creative pillars and one technical infrastructure practice.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
            Every engagement runs on defined scope, written proposals, and production-ready file
            handover — engineered under one accountable studio structure.
          </p>
        </div>

        {/* All 5 Service Divisions */}
        <div className="mt-12 space-y-6">
          {SERVICE_DIVISIONS.map((service) => (
            <article
              key={service.slug}
              className="card-interactive rounded-xl border border-[#24242D] bg-[#0F0F13]/85 backdrop-blur-sm p-7 sm:p-10"
            >
              <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start">
                <div>
                  <div className="flex items-center gap-3 text-xs text-[#D9A74A]">
                    <span className="font-mono-tabular font-semibold">{service.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.engineLabel}</span>
                    {service.isSpecialist && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#A1A1AA]">Specialist Practice</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F4F0] mt-2.5 leading-tight">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                    {service.heroStatement}
                  </p>
                </div>

                <div className="flex flex-col justify-between h-full">
                  <div className="grid sm:grid-cols-2 gap-3">
                    {service.featuredItems.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#E4E4E7] py-1.5"
                      >
                        <Check className="w-4 h-4 text-[#D9A74A] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#1E1E26] flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'service-detail', slug: service.slug })
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D9A74A] text-[#0A0906] text-xs sm:text-sm font-semibold hover:bg-[#ECC26E] transition-colors whitespace-nowrap"
                    >
                      <span>View division</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(service.title)}
                      className="text-sm font-medium text-[#D4D4D8] hover:text-[#ECC26E] transition-colors"
                    >
                      Scope this service
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="card-interactive mt-16 rounded-2xl border border-[#24242D] bg-[#0F0F13]/90 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#D9A74A]">Engage the studio</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F4F0] mt-2">
              Not sure which division you need?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              Describe the outcome you want. We will map it to the right scope — and say plainly if
              part of it belongs elsewhere.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] transition-colors"
            >
              <span>Start a project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={STUDIO_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#2C2C36] text-sm font-semibold text-[#F5F4F0] hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors"
            >
              <span>Ask on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ServiceDetailProps {
  slug: ServiceSlug;
  onNavigate: (next: AppRoute) => void;
  onOpenEnquiry: (preselectedService?: string) => void;
}

export function ServiceDetailPage({ slug, onNavigate, onOpenEnquiry }: ServiceDetailProps) {
  const service =
    SERVICE_DIVISIONS.find((s) => s.slug === slug) ?? SERVICE_DIVISIONS[0];
  const relatedProjects = PROJECT_CASES.filter((p) =>
    service.relatedWorkIds.includes(p.id)
  );

  return (
    <div className="relative z-10 pt-28 sm:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Back link & Division Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'services' })}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#A1A1AA] hover:text-[#ECC26E] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All capabilities</span>
          </button>

          <div className="flex flex-wrap items-center gap-1.5 bg-[#0F0F13]/90 border border-[#24242D] p-1 rounded-lg">
            {SERVICE_DIVISIONS.map((div) => (
              <button
                key={div.slug}
                type="button"
                onClick={() => onNavigate({ page: 'service-detail', slug: div.slug })}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  div.slug === service.slug
                    ? 'bg-[#D9A74A] text-[#0A0906]'
                    : 'text-[#A1A1AA] hover:text-[#F5F4F0]'
                }`}
              >
                {div.number} · {div.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Hero Section */}
        <div className="pb-12 border-b border-[#24242D]">
          <p className="text-xs sm:text-sm font-medium text-[#D9A74A]">
            Capability {service.number} · {service.engineLabel}
          </p>
          <h1
            className="font-display font-bold text-[#F5F4F0] mt-3 leading-[1.02] max-w-4xl"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
          >
            {service.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#D4D4D8] max-w-3xl leading-relaxed">
            {service.heroStatement}
          </p>

          <div className="mt-8 grid sm:grid-cols-3 gap-6 py-6 border-y border-[#1E1E26]">
            <div>
              <div className="text-xs text-[#A1A1AA]">Division</div>
              <div className="mt-1 text-base font-semibold text-[#F5F4F0] font-mono-tabular">
                {service.number}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#A1A1AA]">Engagement</div>
              <div className="mt-1 text-base font-semibold text-[#F5F4F0]">
                Defined scope, written proposal
              </div>
            </div>
            <div>
              <div className="text-xs text-[#A1A1AA]">Delivery</div>
              <div className="mt-1 text-base font-semibold text-[#F5F4F0]">
                Approved, production-ready files
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenEnquiry(service.title)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] transition-colors whitespace-nowrap"
            >
              <span>Start a project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={STUDIO_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#2C2C36] text-sm font-semibold text-[#F5F4F0] hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors whitespace-nowrap"
            >
              <span>Ask on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Approach & Track Record */}
        <section className="py-14 border-b border-[#24242D]">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-start">
            <div>
              <h2 className="font-display font-bold text-3xl text-[#F5F4F0]">
                How we approach it
              </h2>
              <div className="mt-5 space-y-4 text-base text-[#D4D4D8] leading-relaxed">
                {service.approach.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="card-interactive rounded-xl border border-[#24242D] bg-[#0F0F13]/85 p-7">
              <p className="text-xs font-medium text-[#D9A74A]">Track record</p>
              <p className="mt-3 text-base sm:text-lg font-medium text-[#F5F4F0] leading-relaxed">
                {service.trackRecord}
              </p>
              <div className="mt-6 pt-5 border-t border-[#1E1E26] text-xs text-[#A1A1AA]">
                {STUDIO_CONTACT.location} · {STUDIO_CONTACT.phoneDisplay}
              </div>
            </div>
          </div>
        </section>

        {/* Scope & Deliverables */}
        <section className="py-14 border-b border-[#24242D]">
          <div className="mb-10">
            <p className="text-xs font-medium text-[#D9A74A]">Scope &amp; deliverables</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F4F0] mt-2">
              What this division actually delivers.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {service.deliverables.map((group) => (
              <div
                key={group.category}
                className="card-interactive rounded-xl border border-[#24242D] bg-[#0F0F13]/85 p-7"
              >
                <h3 className="text-lg font-semibold text-[#F5F4F0] pb-4 border-b border-[#1E1E26]">
                  {group.category}
                </h3>
                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#D4D4D8]">
                      <Check className="w-4 h-4 text-[#D9A74A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Relevant Work */}
        {relatedProjects.length > 0 && (
          <section className="py-14 border-b border-[#24242D]">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-medium text-[#D9A74A]">Relevant work</p>
                <h2 className="font-display font-bold text-3xl text-[#F5F4F0] mt-2">
                  Projects in this discipline.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'works' })}
                className="btn-explore-work inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map((project) => (
                <div
                  key={project.id}
                  className="card-interactive rounded-xl border border-[#24242D] bg-[#0F0F13]/85 overflow-hidden flex flex-col"
                >
                  {project.image && (
                    <div className="aspect-[2/1] w-full overflow-hidden bg-[#0A0A0E] border-b border-[#1E1E26]">
                      <img
                        src={project.image}
                        alt={project.client}
                        width={1200}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain object-center"
                      />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                        <span className="text-[#D9A74A]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.client}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-[#F5F4F0] mt-2">
                        {project.client} — {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#1E1E26] flex items-baseline justify-between">
                      <span className="font-display text-2xl font-bold text-[#D9A74A] font-mono-tabular">
                        {project.metric}
                      </span>
                      <span className="text-xs text-[#A1A1AA]">{project.metricLabel}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Division Closing CTA */}
        <section className="pt-14">
          <div className="card-interactive rounded-2xl border border-[#24242D] bg-[#0F0F13]/90 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#D9A74A]">{service.engineLabel}</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F4F0] mt-2">
                Let’s scope this properly.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                Send the brief, the constraints, and the deadline. You will receive a written
                proposal with milestones before any work begins.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenEnquiry(service.title)}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Start a project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
