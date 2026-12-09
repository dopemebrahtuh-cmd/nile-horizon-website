import { useState, useEffect } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { COMPANY_INFO, SITE_ASSETS } from '../data/nileHorizonData';

export type PageId =
  | 'home'
  | 'about'
  | 'capabilities'
  | 'projects'
  | 'vacancy'
  | 'jobs'
  | 'contact'
  | 'safety'
  | 'values'
  | 'impact'
  | 'faq';

export const PAGE_PATHS: Record<PageId, string> = {
  home: '/',
  about: '/about-us',
  capabilities: '/products-and-services',
  projects: '/projects',
  vacancy: '/vacancy',
  jobs: '/jobs',
  contact: '/contact-us',
  safety: '/safety',
  values: '/values',
  impact: '/values',
  faq: '/faq',
};

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onRequestProposal: (discipline?: string) => void;
}

const MENU_ITEMS: { label: string; page: PageId; href: string }[] = [
  { label: 'About Us', page: 'about', href: '/about-us' },
  { label: 'Services', page: 'capabilities', href: '/products-and-services' },
  { label: 'Projects', page: 'projects', href: '/projects' },
  { label: 'Careers', page: 'vacancy', href: '/vacancy' },
  { label: 'Safety', page: 'safety', href: '/safety' },
  { label: 'FAQ', page: 'faq', href: '/faq' },
];

export function Header({
  activePage,
  onNavigate,
  onRequestProposal,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleSelect = (page: PageId) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <>
      {/* Slim, crisp sticky header with solid backdrop-blur so scrolled content never clashes underneath */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 border-b ${
          scrolled
            ? 'bg-[#0b1b2e]/97 backdrop-blur-xl border-white/12 shadow-[0_8px_24px_rgba(3,10,20,0.55)]'
            : 'bg-[#0d3b62]/78 backdrop-blur-md border-white/10'
        }`}
      >
        <div className="mx-auto max-w-[1220px] h-[62px] sm:h-[66px] px-4 sm:px-7 flex items-center justify-between gap-4 sm:gap-6">
          {/* Logo + Stacked Wordmark */}
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="inline-flex items-center gap-2.5 sm:gap-3 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-asher-gold"
          >
            <span className="inline-flex items-center justify-center h-10 w-11 sm:h-10 sm:w-12 rounded-lg bg-white/12 ring-1 ring-white/22 p-1 shadow-[0_0_12px_rgba(255,255,255,0.14)] shrink-0">
              <img
                src={SITE_ASSETS.logo}
                alt="Nile Horizon logo"
                className="h-full w-full object-contain brightness-110 contrast-105 drop-shadow-[0_0_4px_rgba(255,255,255,0.35)]"
              />
            </span>
            <span className="flex flex-col justify-center gap-1 leading-none">
              <span className="font-display text-[15.5px] sm:text-lg font-extrabold tracking-wide text-white leading-none">
                {COMPANY_INFO.brandShort}
              </span>{' '}
              <span className="font-display text-[8.5px] sm:text-[9.5px] font-semibold tracking-[0.2em] text-white/80 uppercase leading-none">
                GENERAL TRADING PLC
              </span>
            </span>
          </button>

          {/* Clean 5-link desktop category nav matching Asher Power */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-semibold text-white/92"
          >
            {MENU_ITEMS.map((item) => {
              const isCurrent =
                activePage === item.page ||
                (item.page === 'vacancy' && activePage === 'jobs') ||
                (item.page === 'values' && activePage === 'impact');
              return (
                <a
                  key={item.page}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(item.page);
                  }}
                  className={`py-1 underline-offset-8 decoration-2 decoration-asher-gold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-asher-gold ${
                    isCurrent
                      ? 'text-asher-gold underline'
                      : 'hover:text-asher-gold hover:underline'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Gold-outlined CTA button (desktop) / Gold 3-bar hamburger (mobile) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onRequestProposal()}
              className="hidden lg:inline-flex items-center justify-center px-5 py-2 text-sm font-bold text-asher-gold border-2 border-asher-gold hover:bg-asher-gold hover:text-asher-navy rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Quick Quote
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label="Open menu"
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 -mr-1.5 rounded-md text-asher-gold hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Menu className="h-7 w-7" strokeWidth={1.85} />
            </button>
          </div>
        </div>
      </header>

      {/* EXACT Asher Power full-screen dark navy menu (matches screenshot 20-40-23) */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[60] bg-asher-navy px-6 sm:px-10 pb-10 overflow-y-auto flex flex-col"
        >
          {/* Sticky top bar so the gold close X button never scrolls out of view on mobile */}
          <div className="sticky top-0 z-10 -mx-6 sm:-mx-10 px-6 sm:px-10 py-3.5 bg-asher-navy/95 backdrop-blur-md border-b border-white/10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => handleSelect('home')}
              aria-label="Return to Home page"
              className="inline-flex items-center gap-2.5 cursor-pointer shrink-0"
            >
              <span className="inline-flex items-center justify-center rounded-lg bg-white/12 ring-1 ring-white/22 px-1.5 py-1 shadow-[0_0_12px_rgba(255,255,255,0.14)] shrink-0">
                <img
                  src={SITE_ASSETS.logo}
                  alt="Nile Horizon logo"
                  className="h-8 w-auto object-contain brightness-110 contrast-105 drop-shadow-[0_0_4px_rgba(255,255,255,0.35)]"
                />
              </span>
              <span className="flex flex-col text-left leading-none">
                <span className="font-display text-sm font-extrabold tracking-wide text-white">
                  {COMPANY_INFO.brandShort}
                </span>{' '}
                <span className="mt-0.5 font-display text-[8px] font-semibold tracking-[0.2em] text-white/75 uppercase">
                  GENERAL TRADING PLC
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="h-11 w-11 inline-flex items-center justify-center rounded-md border border-asher-gold/45 bg-asher-card/80 text-asher-gold hover:bg-asher-gold hover:text-asher-navy transition-colors cursor-pointer shrink-0"
            >
              <X className="h-6 w-6" strokeWidth={2.2} />
            </button>
          </div>

          {/* Left-aligned bold gold rows matching the logo alignment */}
          <nav aria-label="Mobile menu" className="mt-2">
            {[
              ...MENU_ITEMS,
              { label: 'Values & Impact', page: 'values' as PageId, href: '/values' },
              { label: 'Contact Us', page: 'contact' as PageId, href: '/contact-us' },
            ].map((item, idx, arr) => {
              const isLast = idx === arr.length - 1;
              const isCurrent =
                activePage === item.page ||
                (item.page === 'vacancy' && activePage === 'jobs') ||
                (item.page === 'values' && activePage === 'impact');
              return (
                <div
                  key={item.page}
                  className={isLast ? '' : 'border-b border-white/14'}
                >
                  <a
                    href={item.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelect(item.page);
                    }}
                    className={`flex items-center justify-start gap-3 w-full py-2.5 text-left font-display text-[1.45rem] sm:text-[1.6rem] font-bold tracking-tight leading-tight transition-colors cursor-pointer ${
                      isCurrent ? 'text-white' : 'text-asher-gold hover:text-white'
                    }`}
                  >
                    {isCurrent && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-asher-gold shrink-0"
                      />
                    )}
                    <span>{item.label}</span>
                  </a>
                </div>
              );
            })}
          </nav>

          {/* Bottom left-aligned action pair matching menu alignment */}
          <div className="mt-6 flex items-center justify-start gap-3.5">
            <a
              href="tel:+251913421883"
              aria-label="Call Nile Horizon Executive & Tender Desk"
              className="h-[50px] w-[50px] rounded-md bg-asher-gold hover:bg-asher-gold-light text-asher-navy inline-flex items-center justify-center transition-colors shrink-0"
            >
              <Phone className="h-5.5 w-5.5 fill-current" strokeWidth={1.6} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onRequestProposal();
              }}
              className="h-[50px] px-7 text-base font-display font-bold text-asher-gold border-2 border-asher-gold hover:bg-asher-gold hover:text-asher-navy rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Quick Quote
            </button>
          </div>
        </div>
      )}
    </>
  );
}
