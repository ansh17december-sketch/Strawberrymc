import { useState } from 'react';
import { BookOpen, MessageSquare, Scale, ShieldAlert } from 'lucide-react';
import { useAuthAndSite } from '../context/AuthAndSiteContext';

type RulesTab = 'overview' | 'minecraft' | 'discord';

export default function RulesPage() {
  const [activeTab, setActiveTab] = useState<RulesTab>('overview');
  const { siteConfig } = useAuthAndSite();
  const { rules, brand } = siteConfig;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="rounded-2xl border border-rose-900/60 bg-[var(--sbmc-surface)] p-6 sm:p-8">
        {/* Header & Tabs matching AppleMC /rules/ structure */}
        <div className="flex flex-col justify-between gap-4 border-b border-rose-950/80 pb-6 md:flex-row md:items-center">
          <div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white">
              {rules.pageTitle}
            </h1>
            <p className="mt-1 text-sm text-rose-100/70">{rules.pageSubtitle}</p>
          </div>

          <div
            role="tablist"
            aria-label="Rules Categories"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-rose-950 bg-[#12070a] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'overview'}
              onClick={() => setActiveTab('overview')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'bg-[var(--sbmc-primary)] text-white'
                  : 'text-rose-100/75 hover:text-white'
              }`}
            >
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Overview</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'minecraft'}
              onClick={() => setActiveTab('minecraft')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'minecraft'
                  ? 'bg-[var(--sbmc-primary)] text-white'
                  : 'text-rose-100/75 hover:text-white'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Minecraft Server</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'discord'}
              onClick={() => setActiveTab('discord')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'discord'
                  ? 'bg-[var(--sbmc-primary)] text-white'
                  : 'text-rose-100/75 hover:text-white'
              }`}
            >
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Discord Server</span>
            </button>
          </div>
        </div>

        {/* Tab Panels */}
        {activeTab === 'overview' && (
          <div role="tabpanel" aria-label="Overview" className="animate-panel-enter mt-6 space-y-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                {rules.overviewTitle}
              </h2>
              <p className="mt-1 text-xs italic text-rose-200/70">{rules.lastUpdated}</p>
            </div>

            <div className="space-y-4 border-t border-rose-950/80 pt-5 text-sm leading-relaxed text-rose-100/80 sm:text-base">
              <p>{rules.intro}</p>
              <p>{rules.disclaimer}</p>
              <p className="italic text-rose-100/90">
                {rules.signOff} —{' '}
                <strong className="font-semibold not-italic text-white">{rules.teamName}</strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={brand.supportUrl}
                target="_blank"
                rel="noreferrer"
                className="interactive-btn inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[var(--sbmc-secondary)] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
              >
                <span>{rules.supportButtonText}</span>
              </a>
              <button
                type="button"
                onClick={() => setActiveTab('minecraft')}
                className="interactive-btn inline-flex min-h-[42px] items-center rounded-xl border border-rose-800/70 bg-[#230e15] px-4 py-2.5 text-sm font-semibold text-rose-100 hover:text-white"
              >
                Read Minecraft Rules
              </button>
            </div>
          </div>
        )}

        {activeTab === 'minecraft' && (
          <div role="tabpanel" aria-label="Minecraft Server" className="animate-panel-enter mt-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-xl font-bold text-white">
                Minecraft Network Guidelines
              </h2>
              <span className="text-xs text-rose-200/70">Applies to all realms</span>
            </div>

            <div className="space-y-3">
              {rules.minecraftRules.map((rule, idx) => (
                <article
                  key={`${rule.number}-${idx}`}
                  className="interactive-card rounded-xl border border-rose-950/80 bg-[#12070a] p-5 hover:border-rose-800/70"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <h3 className="font-display text-base font-bold text-white">
                      {rule.number}. {rule.title}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
                      <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{rule.severity}</span>
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-rose-100/75">{rule.summary}</p>
                </article>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'discord' && (
          <div role="tabpanel" aria-label="Discord Server" className="animate-panel-enter mt-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-xl font-bold text-white">
                Discord Community Guidelines
              </h2>
              <span className="font-mono text-xs text-sky-300">{brand.discordInvite}</span>
            </div>

            <div className="space-y-3">
              {rules.discordRules.map((rule, idx) => (
                <article
                  key={`${rule.number}-${idx}`}
                  className="rounded-xl border border-rose-950/80 bg-[#12070a] p-5"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <h3 className="font-display text-base font-bold text-white">
                      {rule.number}. {rule.title}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
                      <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{rule.severity}</span>
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-rose-100/75">{rule.summary}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
