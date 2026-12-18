import { Check, Copy, ExternalLink, ShoppingCart, Snowflake } from 'lucide-react';
import { PageId } from '../data/strawberryData';
import { useAuthAndSite } from '../context/AuthAndSiteContext';

interface FooterShellProps {
  onNavigate: (page: PageId) => void;
  copiedIp: boolean;
  onCopyIp: () => void;
  snowEnabled: boolean;
  onToggleSnow: () => void;
}

export default function FooterShell({
  onNavigate,
  copiedIp,
  onCopyIp,
  snowEnabled,
  onToggleSnow,
}: FooterShellProps) {
  const { siteConfig } = useAuthAndSite();
  const { brand, footer, navigation } = siteConfig;

  return (
    <footer className="relative z-10 mt-16 border-t border-rose-950/80 bg-[#12070a]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Column 1: Play Now */}
          <div>
            <h2 className="font-display text-base font-bold text-white">{footer.playNowTitle}</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-rose-100/70">
              {footer.playNowDescription}
            </p>
            <button
              type="button"
              onClick={onCopyIp}
              className="interactive-btn mt-4 inline-flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-950/40 px-4 py-2 font-mono text-xs font-semibold text-white hover:bg-[var(--sbmc-primary)] focus-visible:outline-2 focus-visible:outline-rose-400"
            >
              <span>{brand.ip}</span>
              {copiedIp ? (
                <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-rose-300" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Column 2: Links */}
          <div>
            <h2 className="font-display text-base font-bold text-white">{footer.linksTitle}</h2>
            <ul className="mt-2.5 space-y-2 text-sm">
              {navigation.showRules && (
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('rules')}
                    className="text-rose-100/70 transition-colors hover:text-white"
                  >
                    {navigation.rulesLabel}
                  </button>
                </li>
              )}
              {navigation.showVote && (
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('vote')}
                    className="text-rose-100/70 transition-colors hover:text-white"
                  >
                    {navigation.voteLabel} Rewards
                  </button>
                </li>
              )}
              {navigation.showStaff && (
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('staff')}
                    className="text-rose-100/70 transition-colors hover:text-white"
                  >
                    {navigation.staffLabel} Roster
                  </button>
                </li>
              )}
              {navigation.showApply && (
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('apply')}
                    className="text-rose-100/70 transition-colors hover:text-white"
                  >
                    {navigation.applyLabel} Hub
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Column 3: Store (External Link) */}
          {navigation.showStore && (
            <div>
              <h2 className="font-display text-base font-bold text-white">{footer.storeTitle}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-rose-100/70">
                {footer.storeDescription}
              </p>
              <a
                href={brand.storeUrl}
                target="_blank"
                rel="noreferrer"
                className="interactive-btn mt-4 inline-flex items-center gap-2 rounded-lg bg-[var(--sbmc-secondary)] px-4 py-2 text-xs font-semibold text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-emerald-400"
              >
                <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{footer.storeCtaLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        {/* Bottom Copyright + Snowfall Toggle */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-rose-950/70 pt-6 text-xs text-rose-100/60 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <span>{footer.copyrightText}</span>
            <span aria-hidden="true">·</span>
            <span>{footer.affiliationText}</span>
          </div>
          <button
            type="button"
            onClick={onToggleSnow}
            className="inline-flex items-center gap-2 rounded-lg border border-rose-900/60 bg-[#1a0b10] px-3 py-1.5 text-xs font-medium text-rose-100/80 transition-colors hover:border-sky-400/50 hover:text-white"
          >
            <Snowflake className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            <span>Snow Effects: {snowEnabled ? 'On' : 'Off'}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
