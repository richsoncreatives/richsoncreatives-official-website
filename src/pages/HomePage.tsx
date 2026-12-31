import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, FolderOpen, Layers, Pause, Play } from 'lucide-react';
import {
  BRAND_IDENTITY_BOARDS,
  PROJECT_CASES,
  STUDIO_CONTACT,
  STUDIO_METRICS,
  type BrandIdentityBoard,
} from '../data/studioData';
import type { AppRoute } from '../components/Header';

interface HomePageProps {
  onNavigate: (next: AppRoute) => void;
}

const DEFAULT_PLAYBACK_RATE = 1.65;

const FEATURED_BRAND_IDS = [
  'richson-creatives-identity',
  'freluxe-identity',
  'kerd-farms-identity',
  'dioselle-jewellery-identity',
  'afrolantic-underwater-identity',
  'exo-estates-identity',
  'business-talk-identity',
  'afrocent-commodities-identity',
] as const;

export function HomePage({ onNavigate }: HomePageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const applyPlaybackRate = () => {
      video.defaultPlaybackRate = DEFAULT_PLAYBACK_RATE;
      video.playbackRate = DEFAULT_PLAYBACK_RATE;
    };

    const startPlayback = () => {
      if (userPausedRef.current) return;
      video.muted = true;
      applyPlaybackRate();
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            applyPlaybackRate();
            setIsPlaying(true);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    };

    const handleEnded = () => {
      if (userPausedRef.current) return;
      video.currentTime = 0;
      startPlayback();
    };

    const handleVisibility = () => {
      if (!document.hidden && !userPausedRef.current && video.paused) {
        startPlayback();
      }
    };

    video.addEventListener('loadedmetadata', startPlayback);
    video.addEventListener('canplay', startPlayback);
    video.addEventListener('play', applyPlaybackRate);
    video.addEventListener('playing', applyPlaybackRate);
    video.addEventListener('ended', handleEnded);
    document.addEventListener('visibilitychange', handleVisibility);

    startPlayback();

    return () => {
      video.removeEventListener('loadedmetadata', startPlayback);
      video.removeEventListener('canplay', startPlayback);
      video.removeEventListener('play', applyPlaybackRate);
      video.removeEventListener('playing', applyPlaybackRate);
      video.removeEventListener('ended', handleEnded);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const handlePlayToggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      video.playbackRate = DEFAULT_PLAYBACK_RATE;
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
      setIsPlaying(false);
    }
  };

  const featuredBrands = FEATURED_BRAND_IDS.map((id) =>
    BRAND_IDENTITY_BOARDS.find((board) => board.id === id)
  ).filter((board): board is BrandIdentityBoard => Boolean(board));

  const featuredVisualWorks = PROJECT_CASES.filter((p) => Boolean(p.image));

  return (
    <div className="relative z-10">
      {/* 1. Standalone Hero Video Block — Immediate Autoplay & Constant Replay */}
      <section
        aria-label="Richson Creatives introduction video"
        className="relative w-full pt-16 sm:pt-18 bg-[#060608]"
      >
        <div className="relative w-full aspect-video sm:aspect-auto sm:h-[78vh] sm:min-h-[380px] max-h-[860px] overflow-hidden bg-[#060608] border-b border-[#1D1D24]">
          {!videoFailed ? (
            <video
              ref={videoRef}
              src={STUDIO_CONTACT.heroVideoSrc}
              poster={STUDIO_CONTACT.heroVideoPosterSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onError={() => setVideoFailed(true)}
              className="w-full h-full object-contain sm:object-cover object-center"
            />
          ) : (
            <img
              src={STUDIO_CONTACT.heroVideoPosterSrc}
              alt="Richson Creatives Gold R Emblem showcase"
              width={1280}
              height={720}
              fetchPriority="high"
              decoding="sync"
              className="w-full h-full object-contain sm:object-cover object-center"
            />
          )}

          {!videoFailed && (
            <div className="absolute bottom-2.5 right-3 sm:bottom-6 sm:right-8 z-20">
              <button
                type="button"
                onClick={handlePlayToggle}
                aria-label={isPlaying ? 'Pause introduction video' : 'Play introduction video'}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-[#060608]/75 backdrop-blur-md border border-[#F5F4F0]/15 text-[11px] sm:text-xs font-medium text-[#F5F4F0]/90 hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors"
              >
                {isPlaying ? <Pause className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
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
                Welcome to Richson Creatives · Accra, Ghana · Working across the world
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
                  className="btn-explore-work inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0"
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
            <div
              key={metric.label}
              className="py-7 sm:py-9 px-4 sm:px-6 text-center transition-colors duration-300 hover:bg-[#D9A74A]/[0.04]"
            >
              <div className="font-display font-bold text-4xl sm:text-5xl text-[#D9A74A] font-mono-tabular">
                {metric.value}
              </div>
              <div className="mt-1.5 text-xs sm:text-sm text-[#A1A1AA]">{metric.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Subtle Editorial Marquee Divider */}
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

      {/* 5. Featured Brand Identity Teaser Showcase */}
      <section className="py-20 sm:py-24 border-b border-[#24242D]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#D9A74A]">Brand Identity</p>
              <h2
                className="font-display font-bold text-[#F5F4F0] mt-2 leading-[1.05]"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
              >
                Identities crafted to command attention.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                A curated glimpse of logo marks, visual systems, and full brand worlds built for
                ambitious businesses and institutions.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'works', category: 'Branding' })}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D9A74A] text-[#0A0906] text-xs sm:text-sm font-semibold hover:bg-[#ECC26E] transition-colors whitespace-nowrap"
              >
                <span>View All Branding</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {featuredBrands.map((brand) => (
              <button
                key={brand.id}
                type="button"
                onClick={() => onNavigate({ page: 'works', category: 'Branding' })}
                aria-label={`View ${brand.name} and more branding work`}
                className="card-interactive group text-left rounded-xl border border-[#24242D] bg-[#0F0F13]/85 overflow-hidden flex flex-col"
              >
                <div className="aspect-square w-full overflow-hidden bg-[#0A0A0E] border-b border-[#1E1E26]">
                  <img
                    src={brand.thumbnail}
                    alt={`${brand.name} brand identity showcase`}
                    width={560}
                    height={560}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-3.5 sm:p-4 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-[15px] font-semibold text-[#F5F4F0] truncate group-hover:text-[#ECC26E] transition-colors">
                      {brand.name}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#A1A1AA] truncate mt-0.5">
                      {brand.sector}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#D9A74A] shrink-0 transition-colors" />
                </div>
              </button>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'works', category: 'Branding' })}
              className="btn-explore-work inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold whitespace-nowrap"
            >
              <span>See More Brand Identities on Works</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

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
                className="btn-explore-work inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap"
              >
                <span>Explore Our Work</span>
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
                className="card-interactive group text-left rounded-xl border border-[#24242D] bg-[#0F0F13]/85 overflow-hidden"
              >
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
          <div className="card-interactive rounded-2xl border border-[#24242D] bg-[#0F0F13]/90 backdrop-blur-sm p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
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
