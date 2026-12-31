import { ArrowUpRight, Mail, MapPin, Phone, Star } from 'lucide-react';
import { SERVICE_DIVISIONS, STUDIO_CONTACT } from '../data/studioData';
import type { AppRoute } from './Header';

interface FooterProps {
  onNavigate: (next: AppRoute) => void;
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V22h3.3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8.01 12.27C8.14 12.44 9.77 14.94 12.25 16.01C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.69 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 13.98C16.31 13.86 15.09 13.26 14.87 13.18C14.64 13.1 14.48 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 13 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.48 11.15 9.61 11.01 9.73 10.89C9.84 10.78 9.98 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.5 9.77 8.26 9.56 7.77C9.36 7.29 9.16 7.35 9 7.34C8.86 7.33 8.7 7.33 8.53 7.33Z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: STUDIO_CONTACT.socials.facebook,
    label: 'Richson Creatives on Facebook',
    icon: FacebookIcon,
  },
  {
    name: 'Instagram',
    href: STUDIO_CONTACT.socials.instagram,
    label: 'Richson Creatives on Instagram',
    icon: InstagramIcon,
  },
  {
    name: 'LinkedIn',
    href: STUDIO_CONTACT.socials.linkedin,
    label: 'Richson Creatives on LinkedIn',
    icon: LinkedInIcon,
  },
  {
    name: 'WhatsApp',
    href: STUDIO_CONTACT.socials.whatsapp,
    label: 'Chat with Richson Creatives on WhatsApp',
    icon: WhatsAppIcon,
  },
] as const;

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[#24242D] bg-[#08080B]/92 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_1fr_1fr]">
          {/* Column 1: Brand & Direct Social Icons */}
          <div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="flex items-center gap-2.5 text-left"
            >
              <img
                src={STUDIO_CONTACT.logoSrc}
                alt="Richson Creatives emblem"
                width={36}
                height={36}
                loading="lazy"
                decoding="async"
                className="h-9 w-auto object-contain"
              />
              <div>
                <div className="font-display text-xl font-bold tracking-wide text-[#F5F4F0] leading-none">
                  RICHSON <span className="text-[#D9A74A]">CREATIVES</span>
                </div>
                <div className="text-[11px] text-[#A1A1AA] mt-1 tracking-wide">
                  Your Creative Engine
                </div>
              </div>
            </button>

            <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed max-w-xs">
              An independent creative, publishing, and digital engineering studio in Accra, working
              with individuals, businesses, and institutions across Ghana and West Africa.
            </p>

            {/* Direct Social Media Icon Links */}
            <div className="mt-6 flex items-center gap-2.5" aria-label="Social media profiles">
              {SOCIAL_LINKS.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.name}
                    className="w-11 h-11 rounded-lg border border-[#24242D] bg-[#0F0F13] flex items-center justify-center text-[#D4D4D8] hover:border-[#D9A74A] hover:text-[#ECC26E] hover:bg-[#16161C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A74A]"
                  >
                    <IconComponent />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Explore Links */}
          <div>
            <h3 className="text-xs font-semibold text-[#F5F4F0] tracking-wide mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A1A1AA]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'home' })}
                  className="hover:text-[#ECC26E] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'packages' })}
                  className="hover:text-[#ECC26E] transition-colors"
                >
                  Packages
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'works' })}
                  className="hover:text-[#ECC26E] transition-colors"
                >
                  Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'process' })}
                  className="hover:text-[#ECC26E] transition-colors"
                >
                  Process
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="hover:text-[#ECC26E] transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <a
                  href={STUDIO_CONTACT.portfolioDriveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#D9A74A] hover:text-[#ECC26E] transition-colors"
                >
                  <span>Portfolio Drive</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Capabilities */}
          <div>
            <h3 className="text-xs font-semibold text-[#F5F4F0] tracking-wide mb-4">
              Capabilities
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A1A1AA]">
              {SERVICE_DIVISIONS.map((service) => (
                <li key={service.slug}>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ page: 'service-detail', slug: service.slug })
                    }
                    className="text-left hover:text-[#ECC26E] transition-colors"
                  >
                    {service.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div>
            <h3 className="text-xs font-semibold text-[#F5F4F0] tracking-wide mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#A1A1AA]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9A74A] shrink-0 mt-0.5" />
                <span>
                  {STUDIO_CONTACT.location}
                  <br />
                  <span className="text-xs text-[#A1A1AA]/75 font-mono-tabular">
                    GPS {STUDIO_CONTACT.gps}
                  </span>
                </span>
              </li>
              <li>
                <a
                  href={STUDIO_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#ECC26E] transition-colors font-mono-tabular"
                >
                  <Phone className="w-4 h-4 text-[#D9A74A] shrink-0" />
                  <span>{STUDIO_CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_CONTACT.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#ECC26E] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#D9A74A] shrink-0" />
                  <span>{STUDIO_CONTACT.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Google Review Feedback Band (Visible on Every Page) */}
        <div className="mt-12 rounded-xl border border-[#D9A74A]/30 bg-[#0F0F13]/90 px-6 py-5 sm:px-7 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#D9A74A]/12 border border-[#D9A74A]/30 flex items-center justify-center text-[#ECC26E] shrink-0">
              <Star className="w-5 h-5 fill-[#D9A74A] text-[#D9A74A]" />
            </div>
            <p className="text-sm text-[#E4E4E7] leading-relaxed">
              Richson Creatives would love your feedback.{' '}
              <span className="text-[#A1A1AA]">Please post a review to our profile.</span>
            </p>
          </div>
          <a
            href={STUDIO_CONTACT.reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#D9A74A] text-[#0A0906] text-xs sm:text-sm font-semibold hover:bg-[#ECC26E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ECC26E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080B]"
          >
            <span>Post a review</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Bottom Copyright & Ecosystem Bar */}
        <div className="mt-8 pt-6 border-t border-[#1E1E26] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#A1A1AA]/80">
          <p>© {year} Richson Creatives. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={STUDIO_CONTACT.ecosystem.richsonGlobal}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ECC26E] transition-colors"
            >
              Richson Global
            </a>
            <a
              href={STUDIO_CONTACT.ecosystem.libraryStore}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ECC26E] transition-colors"
            >
              Library Store
            </a>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'start-project', mode: 'request' })}
              className="text-[#D9A74A] hover:text-[#ECC26E] transition-colors"
            >
              Request an Invoice
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'start-project', mode: 'pay' })}
              className="text-[#D9A74A] hover:text-[#ECC26E] transition-colors"
            >
              Pay an Invoice
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
