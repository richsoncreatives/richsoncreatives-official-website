import { useState } from 'react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import {
  CLIENT_BOOKS,
  COMMERCIAL_TERMS,
  CORE_VALUES,
  PROCESS_STEPS,
  STUDIO_CONTACT,
  type BookTitle,
} from '../data/studioData';

interface StudioPageProps {
  onOpenEnquiry: (preselectedService?: string) => void;
}

export function BooksPage({ onOpenEnquiry }: StudioPageProps) {
  const [selectedBook, setSelectedBook] = useState<BookTitle | null>(null);

  return (
    <div className="relative z-10 pt-28 sm:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="pb-10 border-b border-[#24242D]">
          <p className="text-xs font-medium text-[#D9A74A]">
            Client publishing · 30+ authors served · 50+ titles produced
          </p>
          <h1
            className="font-display font-bold text-[#F5F4F0] mt-3 leading-[1.02] max-w-3xl"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
          >
            Books produced for authors and institutions.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#A1A1AA] max-w-3xl leading-relaxed">
            Cover design, interior typesetting, print-ready production, and publishing coordination
            delivered for independent authors and institutional titles.
          </p>
        </div>

        {/* Full Client Book Shelf */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {CLIENT_BOOKS.map((book) => (
            <button
              key={book.title}
              type="button"
              onClick={() => setSelectedBook(book)}
              className="group text-left flex flex-col"
            >
              <div className="aspect-[2/3] w-full rounded-lg overflow-hidden border border-[#24242D] bg-[#14141A] group-hover:border-[#D9A74A]/70 transition-colors">
                <img
                  src={book.cover}
                  alt={`${book.title} by ${book.author}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <span className="mt-3 text-[11px] font-medium text-[#D9A74A]">{book.category}</span>
              <h2 className="mt-0.5 text-sm font-semibold text-[#F5F4F0] leading-snug group-hover:text-[#ECC26E] transition-colors">
                {book.title}
              </h2>
              <p className="mt-1 text-xs text-[#A1A1AA]">{book.author}</p>
            </button>
          ))}
        </div>

        {/* Publishing CTA */}
        <div className="mt-16 rounded-2xl border border-[#24242D] bg-[#0F0F13]/90 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#D9A74A]">Publish properly</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F4F0] mt-2">
              Your manuscript deserves production, not decoration.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              Send us your manuscript and target release format (print, ePub, or Amazon KDP). We
              will respond with a complete production roadmap and written quote.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenEnquiry('Editorial, Writing & Digital Publishing')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] transition-colors whitespace-nowrap"
            >
              <span>Start book production</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={STUDIO_CONTACT.ecosystem.libraryStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#2C2C36] text-sm font-semibold text-[#F5F4F0] hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors whitespace-nowrap"
            >
              <span>Richson Global Library</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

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
            className="w-full max-w-xl rounded-2xl border border-[#2A2A35] bg-[#0D0D11] p-6 sm:p-8 shadow-2xl grid sm:grid-cols-[200px_1fr] gap-6 items-start"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[2/3] w-full max-w-[200px] mx-auto rounded-lg overflow-hidden border border-[#24242D]">
              <img
                src={selectedBook.cover}
                alt={selectedBook.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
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
                <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
                  Studio contribution: {selectedBook.role}.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#1E1E26]">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBook(null);
                    onOpenEnquiry('Editorial, Writing & Digital Publishing');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D9A74A] text-[#0A0906] text-xs font-semibold hover:bg-[#ECC26E] transition-colors"
                >
                  <span>Enquire about book publishing</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ProcessPage({ onOpenEnquiry }: StudioPageProps) {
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
              className="rounded-xl border border-[#24242D] bg-[#0F0F13]/85 backdrop-blur-sm p-6 sm:p-7 flex flex-col justify-between"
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
                className="rounded-xl border border-[#24242D] bg-[#0F0F13]/85 p-6"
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
        <div className="mt-16 rounded-2xl border border-[#24242D] bg-[#0F0F13]/90 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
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
            onClick={() => onOpenEnquiry()}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Book a consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function AboutPage({ onOpenEnquiry }: StudioPageProps) {
  return (
    <div className="relative z-10 pt-28 sm:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Studio Intro */}
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 pb-16 border-b border-[#24242D] items-center">
          <div>
            <p className="text-xs font-medium text-[#D9A74A]">
              About the studio · Accra, Ghana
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

          <div className="rounded-2xl border border-[#24242D] bg-[#0F0F13]/85 p-8 sm:p-10 flex flex-col items-center text-center">
            <img
              src={STUDIO_CONTACT.logoSrc}
              alt="Richson Creatives Gold R Emblem"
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
          <div className="rounded-xl border border-[#24242D] bg-[#0F0F13]/85 p-8">
            <p className="text-xs font-medium text-[#D9A74A]">Our Vision</p>
            <p className="mt-3 text-lg sm:text-xl font-medium text-[#F5F4F0] leading-relaxed">
              To be a single destination for design, branding, publishing, and digital needs —
              comprehensive solutions that help organisations succeed in the digital age.
            </p>
          </div>
          <div className="rounded-xl border border-[#24242D] bg-[#0F0F13]/85 p-8">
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
              <blockquote className="mt-7 p-6 rounded-xl border border-[#24242D] bg-[#0B0B0F] text-base italic text-[#ECC26E]">
                “The work has to hold up when the client is not in the room — in front of a board,
                on a shelf, or on a reader’s phone.”
              </blockquote>
            </div>

            <div className="rounded-xl border border-[#24242D] bg-[#0F0F13]/85 p-7 space-y-4">
              <p className="text-xs font-medium text-[#D9A74A]">Credentials &amp; Background</p>
              <ul className="space-y-3 text-sm text-[#D4D4D8]">
                <li className="pb-3 border-b border-[#1E1E26]">
                  MSc, Information Communication Technology Management — Presbyterian University
                </li>
                <li className="pb-3 border-b border-[#1E1E26]">Master of Theology</li>
                <li className="pb-3 border-b border-[#1E1E26]">
                  Professional diplomas in Business Management &amp; Database Administration
                </li>
                <li className="pb-3 border-b border-[#1E1E26]">
                  Manager, Marketing &amp; Branding — Spalce Technologies Ltd
                </li>
                <li className="pb-3 border-b border-[#1E1E26]">
                  Manager, Design &amp; Packaging — Chocolate Mall Ltd
                </li>
                <li>Seven years of System Administration — Bedisoft Systems Ltd</li>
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
                className="rounded-xl border border-[#24242D] bg-[#0F0F13]/85 p-6"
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
              onClick={() => onOpenEnquiry()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] transition-colors"
            >
              <span>Start a project</span>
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
