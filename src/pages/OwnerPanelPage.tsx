import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Crown,
  Home,
  Layout,
  Lock,
  Palette,
  RotateCcw,
  Save,
  Scale,
  Server,
  ShieldAlert,
  Sparkles,
  Users,
  Vote,
} from 'lucide-react';
import { useAuthAndSite } from '../context/AuthAndSiteContext';
import { SiteConfig } from '../data/strawberryData';
import {
  ApplyAndInboxEditor,
  RulesEditor,
  StaffEditor,
  VoteEditor,
} from '../components/owner/OwnerSectionEditors';

type OwnerTab =
  | 'brand'
  | 'theme'
  | 'nav'
  | 'home'
  | 'rules'
  | 'vote'
  | 'staff'
  | 'apply';

interface OwnerPanelPageProps {
  onOpenAuthModal: () => void;
}

const THEME_PRESETS = [
  {
    name: 'Strawberry Rose',
    primaryColor: '#e11d48',
    secondaryColor: '#10b981',
    backgroundColor: '#0e0709',
    surfaceColor: '#160a0e',
  },
  {
    name: 'Candy Crimson',
    primaryColor: '#dc2626',
    secondaryColor: '#22c55e',
    backgroundColor: '#100608',
    surfaceColor: '#1a0b0e',
  },
  {
    name: 'Pine Wonderland',
    primaryColor: '#10b981',
    secondaryColor: '#f59e0b',
    backgroundColor: '#07110d',
    surfaceColor: '#0d1b15',
  },
  {
    name: 'Arctic Frost',
    primaryColor: '#0ea5e9',
    secondaryColor: '#f43f5e',
    backgroundColor: '#070c14',
    surfaceColor: '#0e1726',
  },
];

const inputCls =
  'mt-1 w-full rounded-lg border border-rose-900/70 bg-[#12070a] px-3 py-2 text-sm text-white placeholder:text-rose-200/35 focus:border-rose-400 focus:outline-none';
const labelCls = 'block text-xs font-semibold text-rose-100/80';

export default function OwnerPanelPage({ onOpenAuthModal }: OwnerPanelPageProps) {
  const {
    user,
    isOwner,
    ownerClaim,
    siteConfig,
    saveSiteConfig,
    resetSiteConfig,
  } = useAuthAndSite();

  const [activeTab, setActiveTab] = useState<OwnerTab>('brand');
  const [draft, setDraft] = useState<SiteConfig>(() => structuredClone(siteConfig));
  const [saving, setSaving] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setDraft(structuredClone(siteConfig));
  }, [siteConfig]);

  if (!user || !isOwner) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-rose-900/70 bg-[#170a0e] p-8 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300">
            <Lock className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="font-display text-2xl font-extrabold text-white">
            Owner Panel Restricted
          </h1>
          <p className="text-sm text-rose-100/75">
            {!user
              ? 'Sign in with your account to access the Owner Panel. If no owner exists yet, the first account that logs in automatically becomes the Owner.'
              : `This Owner Panel is locked to the first account (${ownerClaim?.ownerDisplayName || 'Network Owner'}).`}
          </p>
          {!user && (
            <button
              type="button"
              onClick={onOpenAuthModal}
              className="interactive-btn inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-rose-500"
            >
              <Crown className="h-4 w-4" aria-hidden="true" />
              <span>Login / Sign Up</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  const handleSave = async () => {
    setSaving(true);
    setSaveError(null);
    setSaveFeedback(null);
    try {
      await saveSiteConfig(draft);
      setSaveFeedback('All changes saved and published live across the website!');
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Failed to save changes.');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    setSaving(true);
    setSaveError(null);
    setSaveFeedback(null);
    try {
      await resetSiteConfig();
      setConfirmReset(false);
      setSaveFeedback('Website restored to default StrawberryMC configuration.');
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Failed to reset settings.');
    } finally {
      setSaving(false);
    }
  };

  const tabs: { id: OwnerTab; label: string; icon: typeof Server }[] = [
    { id: 'brand', label: 'Brand & Links', icon: Server },
    { id: 'theme', label: 'Theme & Snow', icon: Palette },
    { id: 'nav', label: 'Nav & Footer', icon: Layout },
    { id: 'home', label: 'Home Page', icon: Home },
    { id: 'rules', label: 'Rules', icon: Scale },
    { id: 'vote', label: 'Vote', icon: Vote },
    { id: 'staff', label: 'Staff Team', icon: Users },
    { id: 'apply', label: 'Apply & Inbox', icon: Sparkles },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      {/* Top Owner Studio Header */}
      <div className="rounded-2xl border border-amber-500/40 bg-[#170a0e] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-rose-950/80 pb-5 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
              <Crown className="h-4 w-4" aria-hidden="true" />
              <span>Owner Customization Studio · Live Control</span>
            </div>
            <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-white">
              Customize Entire Website
            </h1>
            <p className="mt-1 text-sm text-rose-100/75">
              Edit every text block, image, color, navigation link, rule, vote portal, staff
              member, and recruitment track in one place.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setDraft(structuredClone(siteConfig))}
              disabled={saving}
              className="interactive-btn inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-rose-800/70 bg-[#12070a] px-4 py-2 text-xs font-semibold text-rose-100 hover:text-white disabled:opacity-50"
            >
              <span>Discard Draft</span>
            </button>

            {confirmReset ? (
              <button
                type="button"
                onClick={() => void handleReset()}
                disabled={saving}
                className="interactive-btn inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-rose-700 px-4 py-2 text-xs font-bold text-white hover:bg-rose-600"
              >
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <span>Confirm Reset All</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                disabled={saving}
                className="interactive-btn inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-rose-800/70 bg-[#12070a] px-4 py-2 text-xs font-semibold text-rose-200 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Defaults</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => void handleSave()}
              disabled={saving}
              className="interactive-btn inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-bold text-white shadow-lg hover:bg-emerald-500 disabled:opacity-60"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>{saving ? 'Publishing...' : 'Save & Publish Changes'}</span>
            </button>
          </div>
        </div>

        {saveFeedback && (
          <div
            role="status"
            className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-950/35 px-4 py-3 text-xs font-medium text-emerald-200"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
            <span>{saveFeedback}</span>
          </div>
        )}
        {saveError && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-rose-500/50 bg-rose-950/40 px-4 py-3 text-xs font-medium text-rose-200"
          >
            {saveError}
          </div>
        )}

        {/* Section Tabs */}
        <div
          role="tablist"
          aria-label="Website Customization Sections"
          className="mt-5 flex flex-wrap gap-2"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-amber-400/70 bg-amber-500 text-slate-950'
                    : 'border-rose-950 bg-[#12070a] text-rose-100/75 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Body */}
        <div className="mt-6 border-t border-rose-950/80 pt-6">
          {activeTab === 'brand' && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className={labelCls}>Server / Brand Name</label>
                <input
                  type="text"
                  value={draft.brand.name}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, brand: { ...p.brand, name: e.target.value } }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Tagline</label>
                <input
                  type="text"
                  value={draft.brand.tagline}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, brand: { ...p.brand, tagline: e.target.value } }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Edition Subtitle</label>
                <input
                  type="text"
                  value={draft.brand.editionLabel}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      brand: { ...p.brand, editionLabel: e.target.value },
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Server IP</label>
                <input
                  type="text"
                  value={draft.brand.ip}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, brand: { ...p.brand, ip: e.target.value } }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Bedrock Port</label>
                <input
                  type="text"
                  value={draft.brand.bedrockPort}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      brand: { ...p.brand, bedrockPort: e.target.value },
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Supported Minecraft Versions</label>
                <input
                  type="text"
                  value={draft.brand.versions}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, brand: { ...p.brand, versions: e.target.value } }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Players Online Count</label>
                <input
                  type="number"
                  value={draft.brand.playersOnline}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      brand: { ...p.brand, playersOnline: Number(e.target.value) || 0 },
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Discord Users Online Count</label>
                <input
                  type="number"
                  value={draft.brand.discordOnline}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      brand: { ...p.brand, discordOnline: Number(e.target.value) || 0 },
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Discord Invite Label</label>
                <input
                  type="text"
                  value={draft.brand.discordInvite}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      brand: { ...p.brand, discordInvite: e.target.value },
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Discord URL</label>
                <input
                  type="url"
                  value={draft.brand.discordUrl}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, brand: { ...p.brand, discordUrl: e.target.value } }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Support URL</label>
                <input
                  type="url"
                  value={draft.brand.supportUrl}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, brand: { ...p.brand, supportUrl: e.target.value } }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>External Store URL</label>
                <input
                  type="url"
                  value={draft.brand.storeUrl}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, brand: { ...p.brand, storeUrl: e.target.value } }))
                  }
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2 lg:col-span-3 grid grid-cols-1 gap-4 md:grid-cols-2 border-t border-rose-950/80 pt-4">
                <div>
                  <label className={labelCls}>Logo Image URL / Path</label>
                  <input
                    type="text"
                    value={draft.brand.logoPath}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, brand: { ...p.brand, logoPath: e.target.value } }))
                    }
                    className={inputCls}
                  />
                  <img
                    src={draft.brand.logoPath}
                    alt="Logo preview"
                    className="mt-2 h-16 w-16 rounded-xl border border-rose-700/60 object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <label className={labelCls}>Hero Banner Image URL / Path</label>
                  <input
                    type="text"
                    value={draft.brand.bannerPath}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        brand: { ...p.brand, bannerPath: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                  <img
                    src={draft.brand.bannerPath}
                    alt="Banner preview"
                    className="mt-2 h-24 w-full rounded-xl border border-rose-700/60 object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'theme' && (
            <div className="space-y-6">
              <div>
                <div className={labelCls}>Quick Theme Presets</div>
                <div className="mt-2 flex flex-wrap gap-2.5">
                  {THEME_PRESETS.map((preset) => (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() =>
                        setDraft((p) => ({
                          ...p,
                          theme: {
                            ...p.theme,
                            primaryColor: preset.primaryColor,
                            secondaryColor: preset.secondaryColor,
                            backgroundColor: preset.backgroundColor,
                            surfaceColor: preset.surfaceColor,
                          },
                        }))
                      }
                      className="inline-flex items-center gap-2 rounded-xl border border-rose-800/60 bg-[#12070a] px-3.5 py-2 text-xs font-semibold text-white hover:border-rose-400"
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-white/30"
                        style={{ backgroundColor: preset.primaryColor }}
                      />
                      <span>{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {(
                  [
                    ['primaryColor', 'Primary Accent Color'],
                    ['secondaryColor', 'Secondary / Store Accent'],
                    ['backgroundColor', 'Page Background Color'],
                    ['surfaceColor', 'Card Surface Color'],
                  ] as const
                ).map(([key, title]) => (
                  <div
                    key={key}
                    className="rounded-xl border border-rose-900/60 bg-[#12070a] p-4 space-y-2"
                  >
                    <label className={labelCls}>{title}</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={draft.theme[key]}
                        onChange={(e) =>
                          setDraft((p) => ({
                            ...p,
                            theme: { ...p.theme, [key]: e.target.value },
                          }))
                        }
                        className="h-10 w-12 cursor-pointer rounded border border-rose-900/70 bg-[#170a0e] p-1"
                      />
                      <input
                        type="text"
                        value={draft.theme[key]}
                        onChange={(e) =>
                          setDraft((p) => ({
                            ...p,
                            theme: { ...p.theme, [key]: e.target.value },
                          }))
                        }
                        className="w-full rounded-lg border border-rose-900/70 bg-[#170a0e] px-2.5 py-2 font-mono text-xs text-white"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-rose-950/80 pt-5">
                <div className="rounded-xl border border-rose-900/60 bg-[#12070a] p-4 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-white">Default Festive Snowfall</div>
                    <div className="text-xs text-rose-100/65">
                      Controls whether snow is active by default for visitors.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        theme: { ...p.theme, snowEnabledDefault: !p.theme.snowEnabledDefault },
                      }))
                    }
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-bold ${
                      draft.theme.snowEnabledDefault
                        ? 'bg-emerald-600 text-white'
                        : 'bg-rose-950 text-rose-200'
                    }`}
                  >
                    {draft.theme.snowEnabledDefault ? 'ON' : 'OFF'}
                  </button>
                </div>

                <div className="rounded-xl border border-rose-900/60 bg-[#12070a] p-4">
                  <label className={labelCls}>Snowfall Intensity</label>
                  <select
                    value={draft.theme.snowIntensity}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        theme: {
                          ...p.theme,
                          snowIntensity: e.target.value as 'light' | 'medium' | 'blizzard',
                        },
                      }))
                    }
                    className={inputCls}
                  >
                    <option value="light">Light Flurries</option>
                    <option value="medium">Classic Christmas Snow</option>
                    <option value="blizzard">Winter Blizzard</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'nav' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {(
                  [
                    ['homeLabel', 'Home Label'],
                    ['rulesLabel', 'Rules Label'],
                    ['voteLabel', 'Vote Label'],
                    ['storeLabel', 'Store Label'],
                    ['staffLabel', 'Staff Label'],
                    ['applyLabel', 'Apply Label'],
                  ] as const
                ).map(([key, title]) => (
                  <div key={key}>
                    <label className={labelCls}>{title}</label>
                    <input
                      type="text"
                      value={draft.navigation[key]}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          navigation: { ...p.navigation, [key]: e.target.value },
                        }))
                      }
                      className={inputCls}
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 border-t border-rose-950/80 pt-5">
                {(
                  [
                    ['showRules', 'Show Rules Page'],
                    ['showVote', 'Show Vote Page'],
                    ['showStore', 'Show Store Links'],
                    ['showStaff', 'Show Staff Page'],
                    ['showApply', 'Show Apply Page'],
                    ['heroBannerEnabled', 'Show Home Hero'],
                    ['storeShowcaseEnabled', 'Show Store Banner'],
                    ['joinGuideEnabled', 'Show Join Guide'],
                  ] as const
                ).map(([key, title]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        navigation: { ...p.navigation, [key]: !p.navigation[key] },
                      }))
                    }
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 text-xs font-semibold ${
                      draft.navigation[key]
                        ? 'border-emerald-500/50 bg-emerald-950/30 text-white'
                        : 'border-rose-950 bg-[#12070a] text-rose-200/60'
                    }`}
                  >
                    <span>{title}</span>
                    <span className="font-mono font-bold">
                      {draft.navigation[key] ? 'VISIBLE' : 'HIDDEN'}
                    </span>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-rose-950/80 pt-5">
                <div>
                  <label className={labelCls}>Footer Play Now Heading</label>
                  <input
                    type="text"
                    value={draft.footer.playNowTitle}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        footer: { ...p.footer, playNowTitle: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Footer Links Heading</label>
                  <input
                    type="text"
                    value={draft.footer.linksTitle}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        footer: { ...p.footer, linksTitle: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>Footer Play Now Description</label>
                  <textarea
                    rows={2}
                    value={draft.footer.playNowDescription}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        footer: { ...p.footer, playNowDescription: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Footer Store Heading</label>
                  <input
                    type="text"
                    value={draft.footer.storeTitle}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        footer: { ...p.footer, storeTitle: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Footer Store Button Label</label>
                  <input
                    type="text"
                    value={draft.footer.storeCtaLabel}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        footer: { ...p.footer, storeCtaLabel: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>Footer Store Description</label>
                  <textarea
                    rows={2}
                    value={draft.footer.storeDescription}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        footer: { ...p.footer, storeDescription: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Copyright Text</label>
                  <input
                    type="text"
                    value={draft.footer.copyrightText}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        footer: { ...p.footer, copyrightText: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Affiliation Disclaimer</label>
                  <input
                    type="text"
                    value={draft.footer.affiliationText}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        footer: { ...p.footer, affiliationText: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'home' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>Season Badge Text</label>
                  <input
                    type="text"
                    value={draft.home.seasonBadge}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, home: { ...p.home, seasonBadge: e.target.value } }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Hero Title</label>
                  <input
                    type="text"
                    value={draft.home.heroTitle}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, home: { ...p.home, heroTitle: e.target.value } }))
                    }
                    className={inputCls}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>Hero Subtitle</label>
                  <textarea
                    rows={2}
                    value={draft.home.heroSubtitle}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        home: { ...p.home, heroSubtitle: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Primary CTA Prefix (before IP)</label>
                  <input
                    type="text"
                    value={draft.home.primaryCtaPrefix}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        home: { ...p.home, primaryCtaPrefix: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Secondary Store Button Label</label>
                  <input
                    type="text"
                    value={draft.home.secondaryCtaLabel}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        home: { ...p.home, secondaryCtaLabel: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-rose-950/80 pt-5">
                <div>
                  <label className={labelCls}>Store Showcase Eyebrow</label>
                  <input
                    type="text"
                    value={draft.home.storeEyebrow}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, home: { ...p.home, storeEyebrow: e.target.value } }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Store Showcase Title</label>
                  <input
                    type="text"
                    value={draft.home.storeTitle}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, home: { ...p.home, storeTitle: e.target.value } }))
                    }
                    className={inputCls}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>Store Showcase Description</label>
                  <textarea
                    rows={2}
                    value={draft.home.storeDescription}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        home: { ...p.home, storeDescription: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Store Highlight 1</label>
                  <input
                    type="text"
                    value={draft.home.storeHighlight1}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        home: { ...p.home, storeHighlight1: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Store Highlight 2</label>
                  <input
                    type="text"
                    value={draft.home.storeHighlight2}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        home: { ...p.home, storeHighlight2: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Store Showcase Button Label</label>
                  <input
                    type="text"
                    value={draft.home.storeCtaLabel}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        home: { ...p.home, storeCtaLabel: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-rose-950/80 pt-5">
                <div>
                  <label className={labelCls}>How to Join Heading</label>
                  <input
                    type="text"
                    value={draft.home.joinTitle}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, home: { ...p.home, joinTitle: e.target.value } }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>How to Join Subtitle</label>
                  <input
                    type="text"
                    value={draft.home.joinSubtitle}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, home: { ...p.home, joinSubtitle: e.target.value } }))
                    }
                    className={inputCls}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>Support Ticket Button Text</label>
                  <input
                    type="text"
                    value={draft.home.joinSupportCta}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        home: { ...p.home, joinSupportCta: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Java Guide Title</label>
                  <input
                    type="text"
                    value={draft.home.javaTitle}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, home: { ...p.home, javaTitle: e.target.value } }))
                    }
                    className={inputCls}
                  />
                  <label className={`${labelCls} mt-3`}>Java Steps (one per line)</label>
                  <textarea
                    rows={4}
                    value={draft.home.javaSteps.join('\n')}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        home: {
                          ...p.home,
                          javaSteps: e.target.value.split('\n').filter(Boolean).slice(0, 8),
                        },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Bedrock Guide Title</label>
                  <input
                    type="text"
                    value={draft.home.bedrockTitle}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        home: { ...p.home, bedrockTitle: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                  <label className={`${labelCls} mt-3`}>Bedrock Steps (one per line)</label>
                  <textarea
                    rows={4}
                    value={draft.home.bedrockSteps.join('\n')}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        home: {
                          ...p.home,
                          bedrockSteps: e.target.value.split('\n').filter(Boolean).slice(0, 8),
                        },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rules' && <RulesEditor draft={draft} setDraft={setDraft} />}
          {activeTab === 'vote' && <VoteEditor draft={draft} setDraft={setDraft} />}
          {activeTab === 'staff' && <StaffEditor draft={draft} setDraft={setDraft} />}
          {activeTab === 'apply' && <ApplyAndInboxEditor draft={draft} setDraft={setDraft} />}
        </div>
      </div>
    </div>
  );
}
