import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, FolderOpen, Layers, Pause, Play } from 'lucide-react';
import {
  CORE_VALUES,
  PROJECT_CASES,
  STUDIO_CONTACT,
  STUDIO_METRICS,
} from '../data/studioData';
import type { AppRoute } from '../components/Header';

interface HomePageProps {
  onNavigate: (next: AppRoute) => void;
}

const DEFAULT_PLAYBACK_RATE = 1.65;

interface NetworkInfo {
  saveData?: boolean;
  effectiveType?: string;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shouldMountVideo, setShouldMountVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [dataSaverMode, setDataSaverMode] = useState(false);

  // Defer video network load until after first paint/idle so initial render stays instant.
  // Respect Save-Data / slow 2g connections and prefers-reduced-motion with click-to-play facade.
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lowBandwidth = Boolean(
      conn?.saveData || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g'
    );

    if (reducedMotion || lowBandwidth) {
      setDataSaverMode(true);
      return;
    }

    const triggerDeferredLoad = () => setShouldMountVideo(true);

    const idleWin = window as Window & {
      requestIdleCallback?: (cb: IdleRequestCallback, opts?: IdleRequestOptions) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof idleWin.requestIdleCallback === 'function') {
      const idleId = idleWin.requestIdleCallback(triggerDeferredLoad, { timeout: 650 });
      return () => idleWin.cancelIdleCallback?.(idleId);
    }

    const timer = globalThis.setTimeout(triggerDeferredLoad, 250);
    return () => globalThis.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!shouldMountVideo) return;
    const video = videoRef.current;
    if (!video) return;

    const applyPlayback = () => {
      video.defaultPlaybackRate = DEFAULT_PLAYBACK_RATE;
      video.playbackRate = DEFAULT_PLAYBACK_RATE;
    };

    const handleCanPlay = () => {
      applyPlayback();
      setVideoReady(true);
    };

    applyPlayback();
    video.addEventListener('loadedmetadata', applyPlayback);
    video.addEventListener('canplay', handleCanPlay);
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
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('play', applyPlayback);
    };
  }, [shouldMountVideo]);

  const handlePlayToggle = () => {
    if (!shouldMountVideo) {
      setDataSaverMode(false);
      setShouldMountVideo(true);
      return;
    }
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

  const featuredVisualWorks = PROJECT_CASES.filter((p) => Boolean(p.image));

  return (
    <div className="relative z-10">
      {/* 1. Standalone Hero Video Block — Instant Poster Facade + Deferred Stream */}
      <section
        aria-label="Richson Creatives introduction video"
        className="relative w-full pt-16 sm:pt-18 bg-[#060608]"
      >
        <div className="relative w-full h-[64vh] min-h-[380px] sm:h-[78vh] max-h-[860px] overflow-hidden bg-[#060608] border-b border-[#1D1D24]">
          {/* Lightweight 31KB Poster Image — Renders Immediately with Zero Layout Shift */}
          <img
            src={STUDIO_CONTACT.heroVideoPosterSrc}
            alt="Richson Creatives Gold R Emblem showcase"
            width={1280}
            height={720}
            fetchPriority="high"
            decoding="sync"
            className={`w-full h-full object-cover object-center transition-opacity duration-500 ${
              videoReady && !videoFailed ? 'opacity-0' : 'opacity-100'
            }`}
          />

          {/* Deferred MP4 Video — Does Not Block Initial Page Render */}
          {shouldMountVideo && !videoFailed && (
            <video
              ref={videoRef}
              src={STUDIO_CONTACT.heroVideoSrc}
              poster={STUDIO_CONTACT.heroVideoPosterSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onError={() => setVideoFailed(true)}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
                videoReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {/* Click-to-play affordance when reduced-motion / Save-Data mode is active */}
          {dataSaverMode && !shouldMountVideo && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#060608]/35">
              <button
                type="button"
                onClick={handlePlayToggle}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#D9A74A] text-[#0A0906] text-sm font-semibold shadow-2xl hover:bg-[#ECC26E] transition-colors"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Play studio reel</span>
              </button>
            </div>
          )}

          {!videoFailed && (shouldMountVideo || !dataSaverMode) && (
            <div className="absolute bottom-4 right-5 sm:bottom-6 sm:right-8 z-20">
              <button
                type="button"
                onClick={handlePlayToggle}
                aria-label={isPlaying ? 'Pause introduction video' : 'Play introduction video'}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#060608]/75 backdrop-blur-md border border-[#F5F4F0]/15 text-xs font-medium text-[#F5F4F0]/90 hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause reel' : 'Play reel'}</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 2. Dropped-Down Welcome Statement & Primary CTAs Beneath the Standalone Video */}
      <section className="py-14 sm:py-20 border-b border-[#24242D] bg-[#060608]/75 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-8 lg:gap-12 items-end">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#ECC26E] tracking-wide">
                Welcome to Richson Creatives · Accra, Ghana · Working across West Africa
              </p>
              <h1
                className="font-display font-bold text-[#F5F4F0] mt-3 leading-[0.98] tracking-tight"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
              >
                We turn ideas into <span className="text-[#D9A74A]">identities</span>, books, and digital platforms.
              </h1>
            </div>

            <div className="lg:pb-1">
              <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                An independent creative, publishing, and digital engineering studio helping
                individuals, businesses, and institutions communicate with clarity and lasting
                authority.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'start-project', mode: 'request' })}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'works' })}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#2C2C36] bg-[#0F0F13]/85 text-[#F5F4F0] text-sm font-semibold hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Our Work</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#1E1E26] flex flex-wrap items-center justify-between gap-4 text-xs text-[#A1A1AA]">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>Brand Identity</span>
              <span aria-hidden="true">·</span>
              <span>Editorial &amp; Digital Publishing</span>
              <span aria-hidden="true">·</span>
              <span>Web Design &amp; Infrastructure</span>
              <span aria-hidden="true">·</span>
              <span>Social Media &amp; Presence</span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'packages' })}
              className="inline-flex items-center gap-1.5 text-[#D9A74A] hover:text-[#ECC26E] font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Configure studio packages</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Studio Metrics Strip */}
      <section
        id="studio-metrics"
        className="border-b border-[#24242D] bg-[#0B0B0F]/80 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#24242D]">
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label} className="py-7 sm:py-9 px-4 sm:px-6 text-center">
              <div className="font-display font-bold text-4xl sm:text-5xl text-[#D9A74A] font-mono-tabular">
                {metric.value}
              </div>
              <div className="mt-1.5 text-xs sm:text-sm text-[#A1A1AA]">{metric.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Studio Story, Vision, Leadership & Core Values */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-12 items-center pb-14 border-b border-[#24242D]">
            <div>
              <p className="text-xs font-medium text-[#D9A74A]">
                About Richson Creatives · Accra, Ghana
              </p>
              <h2
                className="font-display font-bold text-[#F5F4F0] mt-2.5 leading-[1.03]"
                style={{ fontSize: 'clamp(2.15rem, 4vw, 3.5rem)' }}
              >
                Creativity is our medium. Precision is our method.
              </h2>
              <p className="mt-5 text-base text-[#D4D4D8] leading-relaxed">
                Richson Creatives brings brand identity, editorial publishing, web design, and
                digital presence under one accountable structure, supported by specialist technology
                and IT infrastructure capability. One studio, one standard, one partner answerable
                for every deliverable.
              </p>

              <div className="mt-8 grid sm:grid-cols-2 gap-5">
                <div className="rounded-xl border border-[#24242D] bg-[#0F0F13]/85 p-6">
                  <p className="text-xs font-medium text-[#D9A74A]">Our Vision</p>
                  <p className="mt-2.5 text-sm sm:text-base text-[#F5F4F0] leading-relaxed">
                    To be a single destination for design, branding, publishing, and digital needs —
                    comprehensive solutions that help organisations succeed in the digital age.
                  </p>
                </div>
                <div className="rounded-xl border border-[#24242D] bg-[#0F0F13]/85 p-6">
                  <p className="text-xs font-medium text-[#D9A74A]">Our Mission</p>
                  <p className="mt-2.5 text-sm sm:text-base text-[#F5F4F0] leading-relaxed">
                    To deliver excellence in every aspect of our work and act as a trusted partner,
                    guiding clients through complexity with confidence.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#24242D] bg-[#0F0F13]/85 backdrop-blur-sm p-8 sm:p-10 flex flex-col items-center text-center">
              <img
                src={STUDIO_CONTACT.logoSrc}
                alt="Richson Creatives Gold R Emblem"
                width={176}
                height={176}
                loading="lazy"
                decoding="async"
                className="w-36 sm:w-44 h-auto object-contain"
              />
              <p className="mt-6 text-xs font-medium text-[#D9A74A]">
                The Gold R · Momentum · Precision · Innovation · Excellence
              </p>
              <p className="mt-3 text-sm text-[#A1A1AA] leading-relaxed">
                Our aerodynamic gold “R” emblem with trailing lines stands for forward momentum,
                design precision, and personal accountability on every deliverable.
              </p>
              <blockquote className="mt-6 pt-5 border-t border-[#1E1E26] text-sm italic text-[#ECC26E]">
                “The work has to hold up when the client is not in the room — in front of a board,
                on a shelf, or on a reader’s phone.”
              </blockquote>
            </div>
          </div>

          {/* Leadership & Core Standards */}
          <div className="pt-14 grid lg:grid-cols-[0.95fr_1.05fr] gap-10 items-start">
            <div className="rounded-xl border border-[#24242D] bg-[#0F0F13]/85 p-7 sm:p-8">
              <p className="text-xs font-medium text-[#D9A74A]">Leadership</p>
              <h3 className="font-display font-bold text-3xl text-[#F5F4F0] mt-2">
                A practitioner’s studio, led by Eric Richson Darko.
              </h3>
              <p className="mt-4 text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                Eric Richson Darko leads Richson Creatives as Founder and Creative Strategist. He
                has guided editorial, visual, and digital publishing pipelines for more than 30
                authors and 50 titles, led brand and packaging functions for consumer and technology
                companies, and administered 100+ user IT infrastructure over seven years.
              </p>
              <div className="mt-6 pt-5 border-t border-[#1E1E26] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9A74A] hover:text-[#ECC26E] transition-colors"
                >
                  <span>Read full studio profile</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'services' })}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] hover:text-[#F5F4F0] transition-colors"
                >
                  <span>View all 5 service divisions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {CORE_VALUES.slice(0, 4).map((value, idx) => (
                <div
                  key={value.title}
                  className="rounded-xl border border-[#24242D] bg-[#0F0F13]/85 p-6"
                >
                  <span className="font-mono-tabular text-xs font-semibold text-[#D9A74A]">
                    0{idx + 1}
                  </span>
                  <h4 className="mt-2 text-base font-semibold text-[#F5F4F0]">{value.title}</h4>
                  <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Subtle Editorial Marquee Divider */}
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

      {/* 6. Selected Works Showcase */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium text-[#D9A74A]">Selected work</p>
              <h2
                className="font-display font-bold text-[#F5F4F0] mt-2 leading-[1.05]"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
              >
                Platforms, books, and brand ecosystems built to hold up.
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
                <span>Explore all works</span>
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
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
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
                  <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">{project.summary}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Studio CTA Band */}
      <section className="py-20 sm:py-24 border-t border-[#24242D]">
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
                Select packages across our four engines, request an itemised invoice, or settle an
                approved project deposit securely online.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'start-project', mode: 'request' })}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] transition-colors whitespace-nowrap"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'packages' })}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#2C2C36] text-sm font-semibold text-[#F5F4F0] hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors whitespace-nowrap"
              >
                <span>Explore Packages</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
