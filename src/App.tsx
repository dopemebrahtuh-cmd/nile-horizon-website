/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { Award, Building2, Compass, HelpCircle, ShieldCheck, Zap } from 'lucide-react';
import { Header, type PageId } from './components/Header';
import { HomePage } from './components/HomePage';
import { SubpageHero } from './components/SubpageHero';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ProjectsSection } from './components/ProjectsSection';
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

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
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

  const handleNavigate = useCallback((page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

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
              onRequestProposal={() => scrollToTenders()}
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
              <AboutSection onStartConversation={() => scrollToTenders()} />
            </>
          )}

          {activePage === 'capabilities' && (
            <>
              <SubpageHero
                kicker={CAPABILITIES_CONTENT.kicker}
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
                description="Clear information on Nile Horizon’s Grade 5 | EPC classification, construction and electromechanical capabilities, safety standards, and tender process."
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
