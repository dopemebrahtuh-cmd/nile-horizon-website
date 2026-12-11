/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import {
  Award,
  Briefcase,
  Building2,
  Compass,
  HelpCircle,
  Phone,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { Header, PAGE_PATHS, type PageId } from './components/Header';
import { HomePage } from './components/HomePage';
import { SubpageHero } from './components/SubpageHero';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CareersSection } from './components/CareersSection';
import { ValuesSection } from './components/ValuesSection';
import { SafetyTriadSection } from './components/SafetyTriadSection';
import { AffiliationsCommunitySection } from './components/AffiliationsCommunitySection';
import { FaqSection } from './components/FaqSection';
import { ContactFooter } from './components/ContactFooter';
import { CustomerSupportWidget } from './components/CustomerSupportWidget';
import { SafetyChartModal } from './components/SafetyChartModal';
import {
  ABOUT_CONTENT,
  AFFILIATIONS_CONTENT,
  CAPABILITIES_CONTENT,
  GOLDEN_TRIAD_CONTENT,
  HERO_CONTENT,
  TENDER_PORTAL_CONTENT,
  VALUES_CONTENT,
} from './data/nileHorizonData';

const PAGE_SEO: Record<PageId, { title: string; description: string }> = {
  home: {
    title: 'Nile Horizon General Trading PLC — Your Vision, Our Horizon',
    description:
      'Nile Horizon General Trading PLC is a Grade 5 EPC contractor in Ethiopia delivering building, road, bridge construction and electromechanical power works.',
  },
  capabilities: {
    title: 'Services | Nile Horizon General Trading PLC',
    description:
      'Explore Nile Horizon civil construction and electromechanical services: buildings, roads, bridges, distribution & MV/HV power works, substations, renewable energy, SCADA, and HVAC.',
  },
  projects: {
    title: 'Projects | Nile Horizon General Trading PLC',
    description:
      'Browse delivered civil construction and electromechanical infrastructure projects across Ethiopia by Nile Horizon General Trading PLC.',
  },
  about: {
    title: 'About Us | Nile Horizon General Trading PLC',
    description:
      'Learn about Nile Horizon General Trading PLC — Grade 5 EPC contractor in Sheger City, Ethiopia specialising in construction and electromechanical works.',
  },
  vacancy: {
    title: 'Current Vacancies | Nile Horizon General Trading PLC',
    description:
      'Explore current vacancies and career opportunities for civil engineers, electrical engineers, technicians, and HSE officers at Nile Horizon in Ethiopia.',
  },
  jobs: {
    title: 'Jobs | Nile Horizon General Trading PLC',
    description:
      'Apply for open engineering, field technician, construction supervision, and safety jobs with Nile Horizon General Trading PLC in Ethiopia.',
  },
  contact: {
    title: 'Contact Us | Nile Horizon General Trading PLC',
    description:
      'Request an engineering consultation or contact Nile Horizon General Trading PLC desks in Sheger City, Ethiopia via tenders@, info@, procurement@, or contact@nilehorizongeneraltrading.com.',
  },
  safety: {
    title: 'Safety & Quality | Nile Horizon General Trading PLC',
    description:
      'Discover our Zero-Harm Site Standard HSE programme aligned with ISO 9001 & ISO 45001 frameworks, mandatory daily PTHA, and Permit-to-Work controls.',
  },
  values: {
    title: 'Values & Impact | Nile Horizon General Trading PLC',
    description:
      'Our guiding principles, governance standards, industry affiliations, and community impact across Ethiopia.',
  },
  impact: {
    title: 'Values & Impact | Nile Horizon General Trading PLC',
    description:
      'Our guiding principles, governance standards, industry affiliations, and community impact across Ethiopia.',
  },
  faq: {
    title: 'FAQ | Nile Horizon General Trading PLC',
    description:
      'Frequently asked questions about Grade 5 EPC standing, construction and electromechanical services, safety standards, and requesting a quote.',
  },
};

function pageFromPathname(pathname: string): PageId {
  const clean = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  switch (clean) {
    case '/about':
    case '/about-us':
      return 'about';
    case '/capabilities':
    case '/services':
    case '/products-and-services':
      return 'capabilities';
    case '/projects':
      return 'projects';
    case '/vacancy':
    case '/vacancies':
    case '/careers':
      return 'vacancy';
    case '/jobs':
      return 'jobs';
    case '/contact':
    case '/contact-us':
      return 'contact';
    case '/safety':
      return 'safety';
    case '/values':
      return 'values';
    case '/impact':
      return 'impact';
    case '/faq':
      return 'faq';
    default:
      return 'home';
  }
}

function isAdminRoute(): boolean {
  const clean = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  return clean === '/admin' || window.location.hash.toLowerCase() === '#admin';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    pageFromPathname(window.location.pathname)
  );
  const [adminMode, setAdminMode] = useState<boolean>(() => isAdminRoute());
  const [safetyChartOpen, setSafetyChartOpen] = useState(false);
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>(
    TENDER_PORTAL_CONTENT.disciplines[0]
  );
  const [selectedNote, setSelectedNote] = useState<string | undefined>(undefined);

  const scrollToId = useCallback((id: string) => {
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  const handleNavigate = useCallback(
    (page: PageId) => {
      setAdminMode(false);
      setActivePage(page);
      const targetPath = PAGE_PATHS[page] || '/';
      if (window.location.pathname !== targetPath || window.location.hash) {
        window.history.pushState({ page }, '', targetPath);
      }
      if (page === 'contact') {
        scrollToId('tenders');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [scrollToId]
  );

  const handleExitAdmin = useCallback(() => {
    setAdminMode(false);
    setActivePage('home');
    window.history.pushState({ page: 'home' }, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setAdminMode(isAdminRoute());
      setActivePage(pageFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  // Scroll directly to the verified reviews moderation section on /admin
  useEffect(() => {
    if (adminMode && activePage === 'home') {
      const timer = window.setTimeout(() => {
        scrollToId('reviews');
      }, 140);
      return () => window.clearTimeout(timer);
    }
  }, [adminMode, activePage, scrollToId]);

  // Sync per-page SEO title, description, OG tags, robots, and canonical URL
  useEffect(() => {
    const seo = PAGE_SEO[activePage] ?? PAGE_SEO.home;
    const canonicalUrl = `https://www.nilehorizongeneraltrading.com${PAGE_PATHS[activePage] || '/'}`;
    document.title = adminMode
      ? 'Admin Moderation | Nile Horizon General Trading PLC'
      : seo.title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.content = content;
    };

    setMeta('meta[name="robots"]', adminMode ? 'noindex, nofollow' : 'index, follow');
    setMeta('meta[name="description"]', seo.description);
    setMeta('meta[property="og:title"]', seo.title);
    setMeta('meta[property="og:description"]', seo.description);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[name="twitter:title"]', seo.title);
    setMeta('meta[name="twitter:description"]', seo.description);

    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.href = canonicalUrl;
  }, [activePage, adminMode]);

  const scrollToTenders = useCallback(
    (discipline?: string, note?: string) => {
      if (discipline) {
        setSelectedDiscipline(discipline);
      }
      if (note) {
        setSelectedNote(note);
      }
      scrollToId('tenders');
    },
    [scrollToId]
  );

  useEffect(() => {
    if (!safetyChartOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSafetyChartOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [safetyChartOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-asher-navy text-white">
        <Header
          activePage={activePage}
          onNavigate={handleNavigate}
          onRequestProposal={(discipline) => scrollToTenders(discipline)}
        />

        <main className="flex-1">
          {activePage === 'home' && (
            <HomePage
              onNavigate={handleNavigate}
              onOpenSafetyChart={() => setSafetyChartOpen(true)}
              onRequestProposal={(discipline, note) => scrollToTenders(discipline, note)}
              adminMode={adminMode}
              onExitAdmin={handleExitAdmin}
            />
          )}

          {activePage === 'about' && (
            <>
              <SubpageHero
                kicker={ABOUT_CONTENT.kicker}
                titleLead={`${HERO_CONTENT.headlineLead} ${HERO_CONTENT.headlineAccent}`}
                titleAccent={HERO_CONTENT.headlineTail}
                description={HERO_CONTENT.description}
                icon={Building2}
                onPrimaryCta={() => scrollToTenders(undefined, 'Executive Inquiry')}
                onSecondaryCta={() => handleNavigate('projects')}
                secondaryCtaLabel="VIEW PROJECTS"
                onBackHome={() => handleNavigate('home')}
              />
              <AboutSection
                onStartConversation={(discipline, note) => scrollToTenders(discipline, note)}
              />
            </>
          )}

          {activePage === 'capabilities' && (
            <>
              <SubpageHero
                kicker="PRODUCTS & SERVICES"
                titleLead={CAPABILITIES_CONTENT.headlineLead}
                titleAccent={CAPABILITIES_CONTENT.headlineAccent}
                description={CAPABILITIES_CONTENT.intro}
                icon={Zap}
                onPrimaryCta={() => scrollToTenders()}
                onSecondaryCta={() => handleNavigate('projects')}
                secondaryCtaLabel="OUR PROJECTS"
                onBackHome={() => handleNavigate('home')}
              />
              <CapabilitiesSection
                onSelectDiscipline={(disciplineOption) =>
                  scrollToTenders(disciplineOption)
                }
              />
            </>
          )}

          {activePage === 'projects' && (
            <ProjectsSection
              mode="page"
              onRequestProposal={(discipline, note) => scrollToTenders(discipline, note)}
              onGoToContact={() => scrollToId('contact')}
              onOpenCapabilities={() => handleNavigate('capabilities')}
              onOpenSafety={() => handleNavigate('safety')}
              onBackHome={() => handleNavigate('home')}
            />
          )}

          {(activePage === 'vacancy' || activePage === 'jobs') && (
            <>
              <SubpageHero
                kicker={activePage === 'jobs' ? 'CAREERS & JOBS' : 'VACANCY & CAREERS'}
                titleLead={activePage === 'jobs' ? 'Open' : 'Current'}
                titleAccent={activePage === 'jobs' ? 'Jobs & Roles' : 'Vacancies'}
                description="Join our Grade 5 EPC engineering, civil construction, electromechanical, and HSE teams delivering vital infrastructure projects across Ethiopia."
                icon={Briefcase}
                primaryCtaLabel="APPLY ONLINE"
                onPrimaryCta={() => scrollToTenders(undefined, 'Job Application')}
                secondaryCtaLabel="ABOUT US"
                onSecondaryCta={() => handleNavigate('about')}
                onBackHome={() => handleNavigate('home')}
              />
              <CareersSection
                onApplyRole={(roleNote) => scrollToTenders(undefined, roleNote)}
              />
            </>
          )}

          {activePage === 'contact' && (
            <SubpageHero
              kicker="CONTACT US"
              titleLead="Speak With Our"
              titleAccent="Technical Desk"
              description="Reach Nile Horizon General Trading PLC in Sheger City, Ethiopia for project proposals, tenders, civil construction, and electromechanical inquiries."
              icon={Phone}
              primaryCtaLabel="REQUEST A CALLBACK"
              onPrimaryCta={() => scrollToId('tenders')}
              secondaryCtaLabel="VIEW PROJECTS"
              onSecondaryCta={() => handleNavigate('projects')}
              onBackHome={() => handleNavigate('home')}
            />
          )}

          {activePage === 'values' && (
            <>
              <SubpageHero
                kicker={VALUES_CONTENT.kicker}
                titleLead={VALUES_CONTENT.headlineLead}
                titleAccent={VALUES_CONTENT.headlineAccent}
                description={VALUES_CONTENT.intro}
                icon={Compass}
                onPrimaryCta={() =>
                  scrollToTenders(undefined, 'Mission First / Governance Inquiry')
                }
                onSecondaryCta={() => setSafetyChartOpen(true)}
                secondaryCtaLabel="VIEW SAFETY CHART"
                onBackHome={() => handleNavigate('home')}
              />
              <ValuesSection
                onOpenInquiry={() =>
                  scrollToTenders(undefined, 'Mission First / Governance Inquiry')
                }
                onOpenSafetyChart={() => setSafetyChartOpen(true)}
              />
              <AffiliationsCommunitySection
                onOpenInquiry={(topic) => scrollToTenders(undefined, topic)}
              />
            </>
          )}

          {activePage === 'safety' && (
            <>
              <SubpageHero
                kicker={GOLDEN_TRIAD_CONTENT.kicker}
                titleLead={GOLDEN_TRIAD_CONTENT.headline}
                description={GOLDEN_TRIAD_CONTENT.intro}
                icon={ShieldCheck}
                primaryCtaLabel="VIEW SAFETY CHART"
                onPrimaryCta={() => setSafetyChartOpen(true)}
                secondaryCtaLabel="REQUEST PROPOSAL"
                onSecondaryCta={() => scrollToTenders()}
                onBackHome={() => handleNavigate('home')}
              />
              <SafetyTriadSection
                onOpenSafetyChart={() => setSafetyChartOpen(true)}
                onSelectProtocol={(protocolTitle) =>
                  scrollToTenders(undefined, protocolTitle)
                }
              />
            </>
          )}

          {activePage === 'impact' && (
            <>
              <SubpageHero
                kicker={AFFILIATIONS_CONTENT.kicker}
                titleLead={AFFILIATIONS_CONTENT.headlineLead}
                titleAccent={AFFILIATIONS_CONTENT.headlineAccent}
                description={AFFILIATIONS_CONTENT.intro}
                icon={Award}
                onPrimaryCta={() => scrollToTenders(undefined, 'Community / Accreditation Inquiry')}
                onSecondaryCta={() => scrollToId('contact')}
                onBackHome={() => handleNavigate('home')}
              />
              <AffiliationsCommunitySection
                hideAffiliationsHeader
                onOpenInquiry={(topic) => scrollToTenders(undefined, topic)}
              />
            </>
          )}

          {activePage === 'faq' && (
            <>
              <SubpageHero
                kicker="FREQUENTLY ASKED QUESTIONS"
                titleLead="Answers About Our"
                titleAccent="Services & EPC Delivery"
                description="Clear information on Nile Horizon’s Grade 5 EPC classification, construction and electromechanical capabilities, safety standards, and tender process."
                icon={HelpCircle}
                onPrimaryCta={() => scrollToTenders()}
                onSecondaryCta={() => handleNavigate('projects')}
                secondaryCtaLabel="VIEW PROJECTS"
                onBackHome={() => handleNavigate('home')}
              />
              <FaqSection
                showHeading={false}
                onNavigate={handleNavigate}
                onRequestQuote={() => scrollToTenders()}
              />
            </>
          )}
        </main>

        {/* Signature Asher Power bottom inquiry card + centered gold icons + footer on every page */}
        <ContactFooter
          selectedDiscipline={selectedDiscipline}
          selectedNote={selectedNote}
          onNavigate={handleNavigate}
        />

        <SafetyChartModal
          open={safetyChartOpen}
          onClose={() => setSafetyChartOpen(false)}
        />

        <CustomerSupportWidget
          onNavigate={handleNavigate}
          onRequestQuote={() => scrollToTenders()}
        />
      </div>
    </MotionConfig>
  );
}
