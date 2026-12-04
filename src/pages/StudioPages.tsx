import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  COMMERCIAL_TERMS,
  CORE_VALUES,
  PROCESS_STEPS,
  STUDIO_CONTACT,
} from '../data/studioData';

interface StudioPageProps {
  onStartProject: (preselectedService?: string) => void;
}

export function ProcessPage({ onStartProject }: StudioPageProps) {
  return (
    <div className="relative z-10 pt-28 sm:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="pb-12 border-b border-[#24242D] max-w-3xl">
          <p className="text-xs font-medium text-[#D9A74A]">
            Methodology · Eight steps, every engagement
          </p>
          <h1
            className="font-display font-bold text-[#F5F4F0] mt-3 leading-[1.02]"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
          >
            Structure is what makes creative work dependable.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
            Every engagement follows the same eight steps so scope, cost, written approvals, and
            delivery milestones are never left in doubt.
          </p>
        </div>

        {/* 8-Step Process Grid */}
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="card-interactive rounded-xl border border-[#24242D] bg-[#0F0F13]/85 backdrop-blur-sm p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="font-display font-bold text-3xl text-[#D9A74A] font-mono-tabular">
                  {step.number}
                </div>
                <h2 className="mt-3 text-lg font-semibold text-[#F5F4F0]">{step.title}</h2>
                <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Commercial Terms */}
        <section className="mt-20 pt-14 border-t border-[#24242D]">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#D9A74A]">Commercial terms</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F4F0] mt-2">
              The terms are part of the process.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COMMERCIAL_TERMS.map((term) => (
              <div
                key={term.title}
                className="card-interactive rounded-xl border border-[#24242D] bg-[#0F0F13]/85 p-6"
              >
                <div className="font-display font-bold text-3xl text-[#D9A74A] font-mono-tabular">
                  {term.figure}
                </div>
                <h3 className="mt-2 text-base font-semibold text-[#F5F4F0]">{term.title}</h3>
                <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">{term.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="card-interactive mt-16 rounded-2xl border border-[#24242D] bg-[#0F0F13]/90 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#D9A74A]">Begin at step one</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F4F0] mt-2">
              It starts with a structured conversation.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              Tell us what you need. The first consultation is a clear scoping discussion, not a
              sales pitch.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onStartProject()}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function AboutPage({ onStartProject }: StudioPageProps) {
  return (
    <div className="relative z-10 pt-28 sm:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* About Us Intro */}
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 pb-16 border-b border-[#24242D] items-center">
          <div>
            <p className="text-xs font-medium text-[#D9A74A]">
              About Us · Richson Creatives · Accra, Ghana
            </p>
            <h1
              className="font-display font-bold text-[#F5F4F0] mt-3 leading-[1.02]"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
            >
              Creativity is our medium. Precision is our method.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#D4D4D8] leading-relaxed">
              Richson Creatives brings brand identity, editorial publishing, web design, and digital
              presence under one professional structure, supported by specialist technology and IT
              infrastructure capability. One studio, one standard, one accountable partner.
            </p>
          </div>

          <div className="card-interactive rounded-2xl border border-[#24242D] bg-[#0F0F13]/85 p-8 sm:p-10 flex flex-col items-center text-center">
            <img
              src={STUDIO_CONTACT.logoSrc}
              alt="Richson Creatives Gold R Emblem"
              width={192}
              height={192}
              decoding="async"
              className="w-40 sm:w-48 h-auto object-contain"
            />
            <p className="mt-6 text-xs font-medium text-[#D9A74A]">
              The Gold R · Momentum · Precision · Innovation · Excellence
            </p>
            <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
              Our aerodynamic gold “R” emblem with trailing lines stands for forward momentum,
              design precision, and personal accountability on every deliverable.
            </p>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="py-14 border-b border-[#24242D] grid md:grid-cols-2 gap-6">
          <div className="card-interactive rounded-xl border border-[#24242D] bg-[#0F0F13]/85 p-8">
            <p className="text-xs font-medium text-[#D9A74A]">Our Vision</p>
            <p className="mt-3 text-lg sm:text-xl font-medium text-[#F5F4F0] leading-relaxed">
              To be a single destination for design, branding, publishing, and digital needs —
              comprehensive solutions that help organisations succeed in the digital age.
            </p>
          </div>
          <div className="card-interactive rounded-xl border border-[#24242D] bg-[#0F0F13]/85 p-8">
            <p className="text-xs font-medium text-[#D9A74A]">Our Mission</p>
            <p className="mt-3 text-lg sm:text-xl font-medium text-[#F5F4F0] leading-relaxed">
              To deliver excellence in every aspect of our work and act as a trusted partner,
              guiding clients through complexity with confidence.
            </p>
          </div>
        </div>

        {/* Leadership */}
        <section className="py-16 border-b border-[#24242D]">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-start">
            <div>
              <p className="text-xs font-medium text-[#D9A74A]">Leadership</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F4F0] mt-2">
                A practitioner’s studio, led by Eric Richson Darko.
              </h2>
              <div className="mt-5 space-y-4 text-base text-[#D4D4D8] leading-relaxed">
                <p>
                  Eric Richson Darko leads Richson Creatives as Founder and Creative Strategist. His
                  experience spans creative design, publishing production, information technology,
                  corporate marketing and branding, packaging, and systems administration — the
                  combination that shaped the studio’s multi-disciplinary structure.
                </p>
                <p>
                  He has led editorial, visual, and digital publishing pipelines for more than 30
                  authors and 50 titles, managed brand and packaging functions inside consumer and
                  technology businesses, and maintained 100+ user IT infrastructure across a
                  seven-year engagement.
                </p>
              </div>
              <blockquote className="card-interactive mt-7 p-6 rounded-xl border border-[#24242D] bg-[#0B0B0F] text-base italic text-[#ECC26E]">
                “The work has to hold up when the client is not in the room — in front of a board,
                on a shelf, or on a reader’s phone.”
              </blockquote>
            </div>

            <div className="card-interactive rounded-xl border border-[#24242D] bg-[#0F0F13]/85 p-7 space-y-4">
              <p className="text-xs font-medium text-[#D9A74A]">Credentials &amp; Background</p>
              <ul className="space-y-3 text-sm text-[#D4D4D8]">
                <li className="pb-3 border-b border-[#1E1E26]">
                  MSc, Information Communication Technology Management — Presbyterian University
                </li>
                <li className="pb-3 border-b border-[#1E1E26]">
                  Master of Arts (MA) in Theology
                </li>
                <li className="pb-3 border-b border-[#1E1E26]">
                  Advanced Diploma &amp; Degree in Management Studies, plus Diploma in Database
                  Administration
                </li>
                <li className="pb-3 border-b border-[#1E1E26]">
                  Manager, Marketing &amp; Branding — Spalce Technologies Ltd
                </li>
                <li className="pb-3 border-b border-[#1E1E26]">
                  Manager, Design &amp; Packaging — Chocolate Mall Ltd
                </li>
                <li>System Administration (7 Years) — Bedisoft Systems Ltd</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16 border-b border-[#24242D]">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#D9A74A]">Core values</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F4F0] mt-2">
              The standards that decide how we work.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CORE_VALUES.map((value, idx) => (
              <div
                key={value.title}
                className="card-interactive rounded-xl border border-[#24242D] bg-[#0F0F13]/85 p-6"
              >
                <span className="font-mono-tabular text-xs font-semibold text-[#D9A74A]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2.5 text-lg font-semibold text-[#F5F4F0]">{value.title}</h3>
                <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Closing CTA */}
        <div className="pt-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F4F0]">
              Part of the Richson Global ecosystem.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#A1A1AA]">
              {STUDIO_CONTACT.location} · GPS {STUDIO_CONTACT.gps} · {STUDIO_CONTACT.phoneDisplay}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onStartProject()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] transition-colors"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={STUDIO_CONTACT.ecosystem.richsonGlobal}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#2C2C36] text-sm font-semibold text-[#F5F4F0] hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors"
            >
              <span>Visit Richson Global</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
