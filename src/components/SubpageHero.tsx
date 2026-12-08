import { ArrowLeft, ArrowRight, type LucideIcon } from 'lucide-react';
import { SITE_ASSETS } from '../data/nileHorizonData';
import { ResilientImage } from './ResilientImage';

interface SubpageHeroProps {
  kicker: string;
  titleLead: string;
  titleAccent?: string;
  description: string;
  icon?: LucideIcon;
  primaryCtaLabel?: string;
  onPrimaryCta?: () => void;
  secondaryCtaLabel?: string;
  onSecondaryCta?: () => void;
  onBackHome: () => void;
  backdropSrc?: string;
}

export function SubpageHero({
  kicker,
  titleLead,
  titleAccent,
  description,
  icon: Icon,
  primaryCtaLabel = 'REQUEST PROPOSAL',
  onPrimaryCta,
  secondaryCtaLabel = 'CONTACT US',
  onSecondaryCta,
  onBackHome,
  backdropSrc = SITE_ASSETS.heroBackdrop,
}: SubpageHeroProps) {
  return (
    <section className="relative min-h-[370px] lg:min-h-[440px] flex items-center overflow-hidden pt-[100px] pb-11 sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-16 bg-asher-navy text-white">
      <div className="absolute inset-0">
        <ResilientImage
          src={backdropSrc}
          alt={titleLead}
          fallbackLabel={titleLead}
          priority
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0e5a8d]/88 via-[#1f6da3]/62 to-asher-navy"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0e4e7c]/85 via-[#155b8d]/45 to-transparent"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1220px] px-5 sm:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="mb-5 inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-asher-gold hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 font-display text-xs sm:text-sm font-bold tracking-widest text-asher-gold uppercase mb-2.5">
            {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
            <span>{kicker}</span>
          </p>
          <h1 className="font-display font-extrabold tracking-tight text-[clamp(1.78rem,6.4vw,3.45rem)] leading-[1.08] text-balance break-words">
            <span className="text-asher-gold">{titleLead}</span>
            {titleAccent && (
              <>
                {' '}
                <span className="text-white">{titleAccent}</span>
              </>
            )}
          </h1>
          <div className="mt-4 h-[3px] w-24 bg-asher-gold" aria-hidden="true" />
          <p className="mt-5 text-base sm:text-lg text-white/92 leading-relaxed max-w-[60ch]">
            {description}
          </p>

          {(onPrimaryCta || onSecondaryCta) && (
            <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3.5 max-w-[280px] sm:max-w-none">
              {onPrimaryCta && (
                <button
                  type="button"
                  onClick={onPrimaryCta}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer shadow-md whitespace-nowrap"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
              {onSecondaryCta && (
                <button
                  type="button"
                  onClick={onSecondaryCta}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-asher-gold border-2 border-asher-gold bg-asher-navy/30 hover:bg-asher-gold hover:text-asher-navy rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{secondaryCtaLabel}</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
