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
  { label: 'Vacancy', page: 'vacancy', href: '/vacancy' },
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
      {/* Exact Asher Power floating translucent rounded blue header */}
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3.5 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto max-w-[1220px] h-[68px] px-5 sm:px-7 rounded-2xl flex items-center justify-between gap-6 transition-all duration-200 ${
            scrolled
              ? 'bg-[#0f2b46]/92 backdrop-blur-md shadow-[0_14px_32px_rgba(4,16,32,0.45)] border border-white/10'
              : 'bg-[#176194]/48 backdrop-blur-md shadow-[0_12px_30px_rgba(6,28,50,0.32)] border border-white/10'
          }`}
        >
          {/* Logo + Stacked Wordmark matching Asher Power's ASHER / POWER lockup */}
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="inline-flex items-center gap-3 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-asher-gold"
          >
            <img
              src={SITE_ASSETS.logo}
              alt="Nile Horizon logo"
              className="h-10 w-auto object-contain shrink-0"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg sm:text-xl font-extrabold tracking-wide text-white">
                {COMPANY_INFO.brandShort}
              </span>
              <span className="mt-1 font-display text-[9px] sm:text-[10px] font-semibold tracking-[0.22em] text-white/85 uppercase">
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
              className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-md text-asher-gold hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Menu className="h-8 w-8" strokeWidth={1.75} />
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
          className="fixed inset-0 z-50 bg-asher-navy px-6 sm:px-10 pt-5 pb-10 overflow-y-auto"
        >
          {/* Top-right thin gold close X */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="h-11 w-11 inline-flex items-center justify-center text-asher-gold hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-8 w-8" strokeWidth={1.6} />
            </button>
          </div>

          {/* 5 exact right-aligned bold gold rows with logo on left of first row */}
          <nav aria-label="Mobile menu" className="mt-4">
            {/* Row 1: Logo left (goes Home) + About right */}
            <div className="flex items-end justify-between gap-4 pb-3 border-b border-white/14">
              <button
                type="button"
                onClick={() => handleSelect('home')}
                aria-label="Return to Home page"
                className="cursor-pointer shrink-0 pb-1"
              >
                <img
                  src={SITE_ASSETS.logo}
                  alt="Nile Horizon logo"
                  className="h-16 w-auto object-contain"
                />
              </button>
              <a
                href={MENU_ITEMS[0].href}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(MENU_ITEMS[0].page);
                }}
                className={`font-display text-[1.75rem] font-bold tracking-tight leading-tight transition-colors cursor-pointer ${
                  activePage === MENU_ITEMS[0].page
                    ? 'text-white'
                    : 'text-asher-gold hover:text-white'
                }`}
              >
                {MENU_ITEMS[0].label}
              </a>
            </div>

            {/* Rows 2+ */}
            {[
              ...MENU_ITEMS.slice(1),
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
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelect(item.page);
                    }}
                    className={`block w-full py-3 text-right font-display text-[1.6rem] font-bold tracking-tight leading-tight transition-colors cursor-pointer ${
                      isCurrent ? 'text-white' : 'text-asher-gold hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                </div>
              );
            })}
          </nav>

          {/* Bottom right action pair: Solid gold square icon + Gold-outlined Quick Quote */}
          <div className="mt-7 flex items-center justify-end gap-3.5">
            <a
              href="tel:+251913421883"
              aria-label="Call Nile Horizon Procurement Desk"
              className="h-[52px] w-[52px] rounded-md bg-asher-gold hover:bg-asher-gold-light text-asher-navy inline-flex items-center justify-center transition-colors shrink-0"
            >
              <Phone className="h-6 w-6 fill-current" strokeWidth={1.6} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onRequestProposal();
              }}
              className="h-[52px] px-8 text-lg font-display font-bold text-asher-gold border-2 border-asher-gold hover:bg-asher-gold hover:text-asher-navy rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Quick Quote
            </button>
          </div>
        </div>
      )}
    </>
  );
}
