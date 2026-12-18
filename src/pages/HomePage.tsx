import {
  Check,
  Copy,
  ExternalLink,
  ShieldCheck,
  ShoppingBag,
  Snowflake,
  Zap,
} from 'lucide-react';
import { useAuthAndSite } from '../context/AuthAndSiteContext';

interface HomePageProps {
  copiedIp: boolean;
  onCopyIp: () => void;
}

export default function HomePage({ copiedIp, onCopyIp }: HomePageProps) {
  const { siteConfig } = useAuthAndSite();
  const { brand, home, navigation } = siteConfig;

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-6 sm:px-6 sm:py-8">
      {/* 1. Hero Banner Showcase */}
      {navigation.heroBannerEnabled && (
        <section aria-label={`${brand.name} Showcase`} className="space-y-6">
          <div className="overflow-hidden rounded-2xl border border-rose-500/30 bg-[#180a0e] shadow-2xl">
            <img
              src={brand.bannerPath}
              alt={`${brand.name} — ${brand.tagline}. Server IP: ${brand.ip}, Port: ${brand.bedrockPort}, Supported Versions: ${brand.versions}`}
              className="w-full h-auto block object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-rose-950/80 bg-[var(--sbmc-surface)] p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                <Snowflake className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{home.seasonBadge}</span>
              </div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                {home.heroTitle}
              </h1>
              <p className="text-sm leading-relaxed text-rose-100/75 sm:text-base">
                {home.heroSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onCopyIp}
                className="interactive-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--sbmc-primary)] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-rose-400 whitespace-nowrap"
              >
                {copiedIp ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Copied: {brand.ip}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {home.primaryCtaPrefix}: {brand.ip}
                    </span>
                  </>
                )}
              </button>
              {navigation.showStore && (
                <a
                  href={brand.storeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="interactive-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-950/50 px-5 py-2.5 text-sm font-semibold text-emerald-200 hover:bg-emerald-800/60 hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-400 whitespace-nowrap"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span>{home.secondaryCtaLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 2. Official Store Showcase */}
      {navigation.storeShowcaseEnabled && navigation.showStore && (
        <section aria-labelledby="official-store-heading">
          <div className="interactive-card rounded-2xl border border-rose-900/60 bg-gradient-to-br from-[#1d0b11] via-[#15090d] to-[#0f1714] p-6 sm:p-8 hover:border-emerald-500/40">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span>{home.storeEyebrow}</span>
                </div>
                <h2
                  id="official-store-heading"
                  className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
                >
                  {home.storeTitle}
                </h2>
                <p className="text-sm leading-relaxed text-rose-100/75">
                  {home.storeDescription}
                </p>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs text-rose-100/80">
                  <span className="inline-flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                    <span>{home.storeHighlight1}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                    <span>{home.storeHighlight2}</span>
                  </span>
                </div>
              </div>

              <div className="shrink-0">
                <a
                  href={brand.storeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="interactive-btn inline-flex min-h-[46px] items-center gap-2.5 rounded-xl bg-[var(--sbmc-secondary)] px-6 py-3 text-sm font-bold text-white shadow-lg hover:opacity-90 focus-visible:outline-2 focus-visible:outline-emerald-300 whitespace-nowrap"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span>{home.storeCtaLabel}</span>
                  <ExternalLink className="h-4 w-4 opacity-90" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. How to Join Guide (Java & Bedrock) */}
      {navigation.joinGuideEnabled && (
        <section
          aria-labelledby="join-guide-heading"
          className="rounded-2xl border border-rose-900/60 bg-[var(--sbmc-surface)] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-rose-950/80 pb-5 sm:flex-row sm:items-center">
            <div>
              <h2
                id="join-guide-heading"
                className="font-display text-2xl font-bold tracking-tight text-white"
              >
                {home.joinTitle}
              </h2>
              <p className="mt-1 text-sm text-rose-100/70">{home.joinSubtitle}</p>
            </div>
            <a
              href={brand.supportUrl}
              target="_blank"
              rel="noreferrer"
              className="interactive-btn inline-flex min-h-[40px] items-center justify-center rounded-lg border border-rose-700/60 bg-[#230e15] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--sbmc-primary)] whitespace-nowrap"
            >
              {home.joinSupportCta}
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="interactive-card space-y-3 rounded-xl border border-rose-950/80 bg-[#12070a] p-5 hover:border-rose-800/70">
              <h3 className="font-display text-base font-bold text-white">{home.javaTitle}</h3>
              <ol className="space-y-2 text-sm text-rose-100/75">
                {home.javaSteps.map((step, idx) => (
                  <li key={`java-step-${idx}`}>
                    {idx + 1}. {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="interactive-card space-y-3 rounded-xl border border-rose-950/80 bg-[#12070a] p-5 hover:border-rose-800/70">
              <h3 className="font-display text-base font-bold text-white">{home.bedrockTitle}</h3>
              <ol className="space-y-2 text-sm text-rose-100/75">
                {home.bedrockSteps.map((step, idx) => (
                  <li key={`bedrock-step-${idx}`}>
                    {idx + 1}. {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
