import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, FolderOpen, Pause, Play } from 'lucide-react';
import {
  CLIENT_BOOKS,
  PROJECT_CASES,
  SERVICE_DIVISIONS,
  STUDIO_CONTACT,
  STUDIO_METRICS,
} from '../data/studioData';
import type { AppRoute } from '../components/Header';

interface HomePageProps {
  onNavigate: (next: AppRoute) => void;
  onOpenEnquiry: (preselectedService?: string) => void;
}

const DEFAULT_PLAYBACK_RATE = 1.65;

export function HomePage({ onNavigate, onOpenEnquiry }: HomePageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const applyPlayback = () => {
      video.defaultPlaybackRate = DEFAULT_PLAYBACK_RATE;
      video.playbackRate = DEFAULT_PLAYBACK_RATE;
    };

    applyPlayback();
    video.addEventListener('loadedmetadata', applyPlayback);
    video.addEventListener('canplay', applyPlayback);
    video.addEventListener('play', applyPlayback);

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          applyPlayback();
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }

    return () => {
      video.removeEventListener('loadedmetadata', applyPlayback);
      video.removeEventListener('canplay', applyPlayback);
      video.removeEventListener('play', applyPlayback);
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.playbackRate = DEFAULT_PLAYBACK_RATE;
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const coreDivisions = SERVICE_DIVISIONS.filter((s) => !s.isSpecialist);
  const specialistDivision = SERVICE_DIVISIONS.find((s) => s.isSpecialist);
  const featuredVisualWorks = PROJECT_CASES.filter((p) => Boolean(p.image));
  const featuredBooks = CLIENT_BOOKS.slice(0, 6);

  return (
    <div className="relative z-10">
      {/* Full-Viewport Welcoming Hero Video */}
      <section
        aria-label="Richson Creatives welcoming introduction"
        className="relative w-full h-screen min-h-[640px] max-h-[1080px] overflow-hidden bg-[#060608]"
      >
        {!videoFailed ? (
          <video
            ref={videoRef}
            src={STUDIO_CONTACT.heroVideoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onError={() => setVideoFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-100"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[#060608]">
            <img
              src={STUDIO_CONTACT.logoSrc}
              alt="Richson Creatives Gold R Emblem"
              className="w-56 sm:w-72 h-auto object-contain"
            />
          </div>
        )}

        {/* Measured top & bottom edge scrims ONLY — center viewport stays crystal-clear so the logo video is prominently visible */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#060608]/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#060608] via-[#060608]/75 to-transparent"
        />

        {/* Subtle playback control in top-right below navbar */}
        {!videoFailed && (
          <div className="absolute top-22 right-5 sm:right-8 z-20">
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? 'Pause introduction video' : 'Play introduction video'}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#060608]/65 backdrop-blur-md border border-[#F5F4F0]/15 text-xs font-medium text-[#F5F4F0]/90 hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause reel' : 'Play reel'}</span>
            </button>
          </div>
        )}

        {/* Welcoming Hero Content anchored along the bottom edge */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-5 sm:px-8 pb-10 sm:pb-14 flex flex-col justify-end">
          <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-6 lg:gap-10 items-end">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#ECC26E] tracking-wide">
                Welcome to Richson Creatives · Accra, Ghana · Working across West Africa
              </p>
              <h1
                className="font-display font-bold text-[#F5F4F0] mt-2.5 leading-[0.98] tracking-tight"
                style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.5rem)' }}
              >
                We turn ideas into <span className="text-[#D9A74A]">identities</span>, books, and digital platforms.
              </h1>
            </div>

            <div className="lg:pb-1">
              <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                An independent creative, publishing, and digital engineering studio helping
                individuals, businesses, and institutions communicate with clarity and lasting authority.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry()}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Start a project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'works' })}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#F5F4F0]/25 bg-[#060608]/55 backdrop-blur-sm text-[#F5F4F0] text-sm font-semibold hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore our work</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-[#F5F4F0]/12 flex items-center justify-between text-xs text-[#A1A1AA]">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>Brand Strategy</span>
              <span aria-hidden="true">·</span>
              <span>Editorial Publishing</span>
              <span aria-hidden="true">·</span>
              <span>Web Engineering</span>
              <span aria-hidden="true">·</span>
              <span>Digital Presence</span>
            </div>
            <a
              href="#studio-metrics"
              className="hidden sm:inline-flex items-center gap-1.5 text-[#D9A74A] hover:text-[#ECC26E] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Scroll to explore</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Metrics Bar */}
      <section id="studio-metrics" className="border-y border-[#24242D] bg-[#0B0B0F]/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#24242D]">
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label} className="py-7 sm:py-9 px-4 sm:px-6 text-center">
              <div className="font-display font-bold text-4xl sm:text-5xl text-[#D9A74A] font-mono-tabular">
                {metric.value}
              </div>
              <div className="mt-1.5 text-xs sm:text-sm text-[#A1A1AA]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Studio Positioning & Disciplines */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#D9A74A] tracking-wide">
                Capabilities · One accountable studio
              </p>
              <h2
                className="font-display font-bold text-[#F5F4F0] mt-2.5 leading-[1.05]"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
              >
                Four core creative pillars, backed by specialist infrastructure.
              </h2>
              <p className="mt-4 text-base text-[#A1A1AA] leading-relaxed">
                Design thinking, editorial publishing, web development, and digital presence sit
                under one professional structure — so your brand, book, and website speak with one voice.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'services' })}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D9A74A] hover:text-[#ECC26E] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View all capabilities</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {coreDivisions.map((service) => (
              <div
                key={service.slug}
                className="group rounded-xl border border-[#24242D] bg-[#0F0F13]/85 backdrop-blur-sm p-7 sm:p-8 hover:border-[#D9A74A]/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-[#D9A74A]">
                        {service.engineLabel}
                      </p>
                      <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F4F0] mt-2 leading-snug">
                        {service.number}. {service.title}
                      </h3>
                    </div>
                    <span className="font-mono-tabular text-2xl font-display font-bold text-[#F5F4F0]/15 group-hover:text-[#D9A74A]/50 transition-colors">
                      {service.number}
                    </span>
                  </div>

                  <p className="mt-3.5 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                    {service.summary}
                  </p>

                  <ul className="mt-6 grid sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#D4D4D8]">
                    {service.featuredItems.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#D9A74A] mt-0.5" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-[#1E1E26] flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'service-detail', slug: service.slug })}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5F4F0] hover:text-[#D9A74A] transition-colors"
                  >
                    <span>Explore division</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(service.title)}
                    className="text-xs font-medium text-[#A1A1AA] hover:text-[#ECC26E] transition-colors"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            ))}
          </div>

          {specialistDivision && (
            <div className="mt-6 rounded-xl border border-[#24242D] bg-[#0F0F13]/85 backdrop-blur-sm p-7 sm:p-8 hover:border-[#D9A74A]/60 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-xs text-[#D9A74A]">
                  <span>Specialist Practice</span>
                  <span aria-hidden="true">·</span>
                  <span>{specialistDivision.engineLabel}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F4F0] mt-2">
                  {specialistDivision.number}. {specialistDivision.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  {specialistDivision.summary} Seven years of enterprise systems administration
                  experience supporting 100+ user environments with 99.5% network uptime.
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'service-detail', slug: specialistDivision.slug })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#2C2C36] text-sm font-semibold text-[#F5F4F0] hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors whitespace-nowrap"
                >
                  <span>View Technology &amp; IT</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="border-y border-[#1E1E26] bg-[#0A0A0E]/75 py-4 overflow-hidden select-none"
      >
        <div className="flex w-max animate-marquee-slow gap-10 text-xs font-medium tracking-widest text-[#A1A1AA]/75 uppercase">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-10 shrink-0">
              <span>Brand Identity</span>
              <span className="text-[#D9A74A]">·</span>
              <span>Editorial &amp; Digital Publishing</span>
              <span className="text-[#D9A74A]">·</span>
              <span>Web Design &amp; Engineering</span>
              <span className="text-[#D9A74A]">·</span>
              <span>Social Media Systems</span>
              <span className="text-[#D9A74A]">·</span>
              <span>Packaging Architecture</span>
              <span className="text-[#D9A74A]">·</span>
              <span>Technology &amp; IT Infrastructure</span>
              <span className="text-[#D9A74A]">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Work Showcase */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium text-[#D9A74A]">Selected work</p>
              <h2
                className="font-display font-bold text-[#F5F4F0] mt-2 leading-[1.05]"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
              >
                Platforms and brand ecosystems built to hold up.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={STUDIO_CONTACT.portfolioDriveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#D9A74A]/40 bg-[#D9A74A]/10 text-xs sm:text-sm font-semibold text-[#ECC26E] hover:bg-[#D9A74A]/20 transition-colors whitespace-nowrap"
              >
                <FolderOpen className="w-4 h-4" />
                <span>Google Drive Portfolio</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'works' })}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5F4F0] hover:text-[#D9A74A] transition-colors whitespace-nowrap"
              >
                <span>All 9 projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {featuredVisualWorks.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onNavigate({ page: 'works' })}
                className="group text-left rounded-xl border border-[#24242D] bg-[#0F0F13]/85 overflow-hidden hover:border-[#D9A74A]/60 transition-colors"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#14141A]">
                  <img
                    src={project.image}
                    alt={`${project.client} — ${project.title}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                    <span className="text-[#D9A74A] font-medium">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.sector}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-[#F5F4F0] mt-2 group-hover:text-[#ECC26E] transition-colors">
                    {project.client}
                  </h3>
                  <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Client Books Shelf Preview */}
      <section className="py-20 sm:py-24 border-t border-[#24242D]/80 bg-[#0B0B0F]/65">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#D9A74A]">
                Client publishing · 30+ authors · 50+ titles
              </p>
              <h2
                className="font-display font-bold text-[#F5F4F0] mt-2 leading-[1.05]"
                style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
              >
                Books designed, formatted, and produced for print and digital release.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'books' })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9A74A] hover:text-[#ECC26E] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Browse all 18 client titles</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {featuredBooks.map((book) => (
              <button
                key={book.title}
                type="button"
                onClick={() => onNavigate({ page: 'books' })}
                className="group text-left"
              >
                <div className="aspect-[2/3] w-full rounded-lg overflow-hidden border border-[#24242D] bg-[#14141A] group-hover:border-[#D9A74A]/70 transition-colors">
                  <img
                    src={book.cover}
                    alt={`${book.title} by ${book.author}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <h3 className="mt-3 text-sm font-semibold text-[#F5F4F0] leading-snug line-clamp-2 group-hover:text-[#ECC26E] transition-colors">
                  {book.title}
                </h3>
                <p className="mt-1 text-xs text-[#A1A1AA]">{book.author}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Studio CTA Band */}
      <section className="py-20 sm:py-28 border-t border-[#24242D]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="rounded-2xl border border-[#24242D] bg-[#0F0F13]/90 backdrop-blur-sm p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#D9A74A]">Work with us</p>
              <h2
                className="font-display font-bold text-[#F5F4F0] mt-2 leading-[1.02]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Bring the studio into the room.
              </h2>
              <p className="mt-4 text-base text-[#A1A1AA] leading-relaxed">
                Tell us what you are building — whether a brand identity, a book production
                pipeline, a website, or technical infrastructure. We will send an itemised proposal
                with clear milestones before work begins.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] transition-colors whitespace-nowrap"
              >
                <span>Start a project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={STUDIO_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#2C2C36] text-sm font-semibold text-[#F5F4F0] hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors whitespace-nowrap"
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
