import { useState } from 'react';
import {
  Check,
  Copy,
  Crown,
  ExternalLink,
  LogIn,
  LogOut,
  Menu,
  Snowflake,
  X,
} from 'lucide-react';
import { PageId } from '../data/strawberryData';
import { useAuthAndSite } from '../context/AuthAndSiteContext';

interface HeaderShellProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  copiedIp: boolean;
  onCopyIp: () => void;
  onOpenAuthModal: () => void;
}

type NavEntry =
  | { kind: 'page'; id: PageId; label: string }
  | { kind: 'external'; id: 'store'; label: string; href: string };

export default function HeaderShell({
  currentPage,
  onNavigate,
  copiedIp,
  onCopyIp,
  onOpenAuthModal,
}: HeaderShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {
    user,
    profile,
    isOwner,
    justClaimedOwner,
    dismissOwnerBanner,
    siteConfig,
    signOutUser,
  } = useAuthAndSite();

  const { brand, navigation } = siteConfig;

  const navItems: NavEntry[] = [
    { kind: 'page', id: 'home', label: navigation.homeLabel },
    ...(navigation.showRules ? [{ kind: 'page' as const, id: 'rules' as const, label: navigation.rulesLabel }] : []),
    ...(navigation.showVote ? [{ kind: 'page' as const, id: 'vote' as const, label: navigation.voteLabel }] : []),
    ...(navigation.showStore
      ? [{ kind: 'external' as const, id: 'store' as const, label: navigation.storeLabel, href: brand.storeUrl }]
      : []),
    ...(navigation.showStaff ? [{ kind: 'page' as const, id: 'staff' as const, label: navigation.staffLabel }] : []),
    ...(navigation.showApply ? [{ kind: 'page' as const, id: 'apply' as const, label: navigation.applyLabel }] : []),
  ];

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-rose-950/70 bg-[#12070a]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400 whitespace-nowrap shrink-0"
          >
            <img
              src={brand.logoPath}
              alt={`${brand.name} Logo`}
              className="h-8 w-8 rounded-md object-cover border border-rose-500/40"
              referrerPolicy="no-referrer"
            />
            <span className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">
              {brand.name}
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => {
              if (item.kind === 'external') {
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 py-1 text-sm font-medium text-rose-100/75 transition-colors hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-400"
                  >
                    <span>{item.label}</span>
                    <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                  </a>
                );
              }

              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-400 ${
                    isActive
                      ? 'text-white'
                      : 'text-rose-100/75 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-[var(--sbmc-primary)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Auth + Owner Panel + Copy IP (+ mobile menu button) */}
          <div className="flex items-center gap-2.5 shrink-0">
            {user ? (
              <div className="hidden sm:flex items-center gap-2">
                {isOwner && (
                  <button
                    type="button"
                    onClick={() => handleNavClick('owner')}
                    className={`interactive-btn inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold whitespace-nowrap shrink-0 ${
                      currentPage === 'owner'
                        ? 'bg-amber-400 text-slate-950'
                        : 'border border-amber-400/50 bg-amber-500/15 text-amber-200 hover:bg-amber-500 hover:text-slate-950'
                    }`}
                  >
                    <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Owner Panel</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onOpenAuthModal}
                  className="inline-flex items-center gap-2 rounded-lg border border-rose-900/70 bg-[#1a0b10] px-3 py-1.5 text-xs font-semibold text-rose-100 hover:text-white max-w-[150px]"
                >
                  <span className="truncate">{profile?.displayName || user.displayName || 'Account'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  aria-label="Sign out"
                  title="Sign out"
                  className="interactive-btn inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-900/70 bg-[#1a0b10] text-rose-200 hover:border-rose-500 hover:text-white"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAuthModal}
                className="interactive-btn hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-rose-700/70 bg-[#1d0c11] px-3.5 py-2 text-xs font-semibold text-white hover:border-rose-400 whitespace-nowrap shrink-0"
              >
                <LogIn className="h-3.5 w-3.5 text-rose-300" aria-hidden="true" />
                <span>Login / Sign Up</span>
              </button>
            )}

            <button
              type="button"
              onClick={onCopyIp}
              className="interactive-btn inline-flex items-center gap-2 rounded-lg bg-[var(--sbmc-primary)] px-4 py-2 text-xs font-semibold text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400 whitespace-nowrap shrink-0"
            >
              {copiedIp ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>IP Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy IP</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="interactive-btn inline-flex h-10 w-10 items-center justify-center rounded-lg border border-rose-900/70 bg-[#1c0c11] text-rose-100 lg:hidden focus-visible:outline-2 focus-visible:outline-rose-400"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="animate-panel-enter border-t border-rose-950/70 bg-[#14080c] px-4 py-3 lg:hidden space-y-3">
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
              {navItems.map((item) => {
                if (item.kind === 'external') {
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex min-h-[44px] items-center justify-between rounded-lg border border-rose-950/60 bg-[#1c0d12] px-3.5 py-2 text-sm font-medium text-rose-100/80 hover:text-white"
                    >
                      <span>{item.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-rose-300" aria-hidden="true" />
                    </a>
                  );
                }

                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-rose-600/20 text-white border border-rose-500/40'
                        : 'bg-[#1c0d12] text-rose-100/80 hover:text-white border border-rose-950/60'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <Snowflake className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />}
                  </button>
                );
              })}
            </nav>

            <div className="flex flex-wrap items-center gap-2 border-t border-rose-950/70 pt-3">
              {user ? (
                <>
                  {isOwner && (
                    <button
                      type="button"
                      onClick={() => handleNavClick('owner')}
                      className="flex-1 inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-3 py-2 text-xs font-bold text-slate-950"
                    >
                      <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Owner Panel</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      void signOutUser();
                    }}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-rose-800/70 bg-[#1c0d12] px-4 py-2 text-xs font-semibold text-rose-100"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuthModal();
                  }}
                  className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-lg border border-rose-700/70 bg-[#1c0d12] px-4 py-2 text-sm font-semibold text-white"
                >
                  <LogIn className="h-4 w-4 text-rose-300" aria-hidden="true" />
                  <span>Login / Sign Up</span>
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* First-Login Owner Claim Notice */}
      {justClaimedOwner && isOwner && (
        <div className="border-b border-amber-500/40 bg-amber-950/60 px-4 py-2.5 text-xs text-amber-100">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Crown className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              <span>
                You logged in first and claimed <strong>Website Owner</strong> status! You can now
                customize every part of {brand.name}.
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  dismissOwnerBanner();
                  handleNavClick('owner');
                }}
                className="rounded-md bg-amber-400 px-3 py-1 font-bold text-slate-950 hover:bg-amber-300"
              >
                Open Owner Panel
              </button>
              <button
                type="button"
                onClick={dismissOwnerBanner}
                className="text-amber-200/80 hover:text-white"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AppleMC-Inspired Network Hero Strip (IP Card · Frosted Logo · Discord Card) */}
      <div className="relative overflow-hidden border-b border-rose-950/80 bg-gradient-to-b from-[#2a0912] via-[#19090e] to-[var(--sbmc-bg)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(225,29,72,0.18),transparent_65%)]"
        />

        <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-5 sm:px-6 md:flex-row">
          {/* Left: Server IP & Players */}
          <button
            type="button"
            onClick={onCopyIp}
            className="interactive-card group flex w-full items-center justify-between gap-4 rounded-xl border border-rose-900/60 bg-[#1a0b10]/90 px-4 py-3 text-left hover:border-rose-500/60 md:w-72 focus-visible:outline-2 focus-visible:outline-rose-400"
          >
            <div>
              <div className="text-xs font-medium text-emerald-300 tabular-nums">
                {brand.playersOnline.toLocaleString()} players online
              </div>
              <div className="mt-0.5 font-mono text-sm font-bold text-white">
                {brand.ip}
              </div>
              <div className="text-xs text-rose-200/70">
                {copiedIp ? 'Copied to clipboard!' : `Click to copy · Port ${brand.bedrockPort}`}
              </div>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-600/20 text-rose-400 group-hover:bg-[var(--sbmc-primary)] group-hover:text-white transition-colors">
              {copiedIp ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </span>
          </button>

          {/* Center: Frosted Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            aria-label={`Go to ${brand.name} Home`}
            className="interactive-btn flex items-center gap-3.5 rounded-2xl p-1 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-rose-400"
          >
            <img
              src={brand.logoPath}
              alt={`${brand.name} Emblem`}
              className="h-16 w-16 rounded-xl border-2 border-rose-400/50 object-cover shadow-lg sm:h-20 sm:w-20"
              referrerPolicy="no-referrer"
            />
            <div className="text-left">
              <div className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {brand.name}
              </div>
              <div className="text-xs font-medium text-rose-200/80">
                {brand.tagline} · {brand.editionLabel}
              </div>
            </div>
          </button>

          {/* Right: Discord Community Card */}
          <a
            href={brand.discordUrl}
            target="_blank"
            rel="noreferrer"
            className="interactive-card group flex w-full items-center justify-between gap-4 rounded-xl border border-rose-900/60 bg-[#1a0b10]/90 px-4 py-3 text-left hover:border-emerald-500/60 md:w-72 focus-visible:outline-2 focus-visible:outline-rose-400"
          >
            <div>
              <div className="text-xs font-medium text-sky-300 tabular-nums">
                {brand.discordOnline.toLocaleString()} users online
              </div>
              <div className="mt-0.5 font-mono text-sm font-bold text-white">
                {brand.discordInvite}
              </div>
              <div className="text-xs text-rose-200/70">
                Support tickets &amp; holiday giveaways
              </div>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600/20 text-emerald-300 group-hover:bg-[var(--sbmc-secondary)] group-hover:text-white transition-colors font-display text-xs font-bold">
              JOIN
            </span>
          </a>
        </div>
      </div>
    </>
  );
}
