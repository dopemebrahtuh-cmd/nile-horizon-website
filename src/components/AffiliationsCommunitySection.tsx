import { ArrowRight, GraduationCap, Leaf, Zap } from 'lucide-react';
import {
  AFFILIATIONS_CONTENT,
  COMMUNITY_CONTENT,
  SITE_ASSETS,
} from '../data/nileHorizonData';
import { ResilientImage } from './ResilientImage';

interface AffiliationsCommunitySectionProps {
  onOpenInquiry: (topic?: string) => void;
  hideAffiliationsHeader?: boolean;
}

const COMMUNITY_ICONS = {
  stem: GraduationCap,
  'disaster-relief': Zap,
  environment: Leaf,
} as const;

export function AffiliationsCommunitySection({
  onOpenInquiry,
  hideAffiliationsHeader = false,
}: AffiliationsCommunitySectionProps) {
  return (
    <>
      {/* Engineering Codes & Standards We Follow */}
      <section
        id="affiliations"
        className={`bg-asher-navy-deep border-y border-white/10 ${
          hideAffiliationsHeader ? 'py-14 lg:py-18' : 'py-16 lg:py-22'
        }`}
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          {!hideAffiliationsHeader && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs sm:text-sm font-bold text-asher-gold tracking-widest uppercase mb-2">
                  {AFFILIATIONS_CONTENT.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance leading-[1.12]">
                  {AFFILIATIONS_CONTENT.headlineLead}{' '}
                  <span className="text-asher-gold">
                    {AFFILIATIONS_CONTENT.headlineAccent}
                  </span>
                </h2>
                <div className="mt-4 h-[3px] w-24 bg-asher-gold" aria-hidden="true" />
              </div>
              <div className="lg:col-span-6">
                <p className="text-base text-slate-300 leading-relaxed">
                  {AFFILIATIONS_CONTENT.intro}
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {AFFILIATIONS_CONTENT.items.map((item) => (
              <div
                key={item.code}
                className="bg-asher-card border border-asher-gold/35 hover:border-asher-gold/75 rounded-xl p-4 sm:p-5 text-center flex flex-col items-center justify-center min-h-[124px] transition-colors"
              >
                <div className="font-display text-base sm:text-lg font-extrabold tracking-tight text-asher-gold leading-tight">
                  {item.code}
                </div>
                <div className="mt-2.5 h-px w-10 bg-asher-gold/35" aria-hidden="true" />
                <div className="mt-2.5 text-xs text-slate-200 leading-snug">
                  {item.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Communities for a Cause */}
      <section id="community" className="asher-blueprint-bg pt-16 pb-24 sm:py-20 lg:py-26">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs sm:text-sm font-bold text-asher-gold tracking-widest uppercase mb-2">
                {COMMUNITY_CONTENT.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.55rem] font-extrabold tracking-tight text-white text-balance leading-[1.12]">
                {COMMUNITY_CONTENT.headlineLead}{' '}
                <span className="text-asher-gold">
                  {COMMUNITY_CONTENT.headlineAccent}
                </span>{' '}
                {COMMUNITY_CONTENT.headlineTail}
              </h2>
              <div className="mt-4 h-[3px] w-24 bg-asher-gold" aria-hidden="true" />
              <p className="mt-6 text-base text-slate-200 leading-relaxed max-w-[62ch]">
                {COMMUNITY_CONTENT.intro}
              </p>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-full max-w-[490px] rounded-xl border border-asher-gold/35 bg-asher-navy-deep p-2.5 shadow-[0_14px_34px_rgba(3,10,20,0.45)]">
                <div className="rounded-lg overflow-hidden bg-asher-navy-deep">
                  <ResilientImage
                    src={SITE_ASSETS.communitySkyline}
                    alt="Sunlit green tree overlooking a modern city skyline representing environmental stewardship"
                    fallbackLabel="Communities for a Cause"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {COMMUNITY_CONTENT.cards.map((card) => {
              const Icon = COMMUNITY_ICONS[card.id];
              return (
                <article
                  key={card.id}
                  className="bg-asher-card border border-asher-gold/35 hover:border-asher-gold/75 rounded-xl p-6 flex flex-col justify-between transition-colors shadow-[0_12px_28px_rgba(3,10,20,0.35)]"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-widest text-asher-gold uppercase">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{card.eyebrow}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-lg sm:text-xl font-extrabold text-white tracking-tight leading-snug">
                      {card.title}
                    </h3>
                    <div
                      className="my-4 h-px w-full bg-asher-gold/25"
                      aria-hidden="true"
                    />
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {card.body}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(card.title)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold tracking-wide uppercase text-asher-gold border border-asher-gold/55 hover:bg-asher-gold hover:text-asher-navy rounded-md transition-colors cursor-pointer"
                    >
                      <span>{card.cta}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
