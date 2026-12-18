import { DEFAULT_SITE_CONFIG, SiteConfig } from '../data/strawberryData';

function clampString(value: unknown, fallback: string, maxLen: number): string {
  if (typeof value !== 'string') return fallback.slice(0, maxLen);
  return value.slice(0, maxLen);
}

function clampNonEmptyString(value: unknown, fallback: string, maxLen: number): string {
  const str = clampString(value, fallback, maxLen).trim();
  return str.length > 0 ? str : fallback.slice(0, maxLen);
}

function clampHexColor(value: unknown, fallback: string): string {
  if (typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value.trim())) {
    return value.trim().toLowerCase();
  }
  return fallback;
}

function clampNumber(value: unknown, fallback: number, min: number, max: number): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, Math.round(num)));
}

export function determineAccountRole(params: {
  ownerExists: boolean;
  ownerUid: string | null;
  currentUid: string;
}): 'owner' | 'member' {
  if (!params.ownerExists) {
    return 'owner';
  }
  return params.ownerUid === params.currentUid ? 'owner' : 'member';
}

export function mergeSiteConfig(raw: Partial<SiteConfig> | null | undefined): SiteConfig {
  const d = DEFAULT_SITE_CONFIG;
  if (!raw || typeof raw !== 'object') {
    return structuredClone(d);
  }

  return {
    brand: {
      name: clampNonEmptyString(raw.brand?.name, d.brand.name, 60),
      tagline: clampString(raw.brand?.tagline, d.brand.tagline, 80),
      editionLabel: clampString(raw.brand?.editionLabel, d.brand.editionLabel, 60),
      ip: clampNonEmptyString(raw.brand?.ip, d.brand.ip, 80),
      bedrockPort: clampString(raw.brand?.bedrockPort, d.brand.bedrockPort, 12),
      versions: clampString(raw.brand?.versions, d.brand.versions, 40),
      playersOnline: clampNumber(raw.brand?.playersOnline, d.brand.playersOnline, 0, 1000000),
      discordOnline: clampNumber(raw.brand?.discordOnline, d.brand.discordOnline, 0, 10000000),
      discordInvite: clampString(raw.brand?.discordInvite, d.brand.discordInvite, 80),
      discordUrl: clampString(raw.brand?.discordUrl, d.brand.discordUrl, 300),
      supportUrl: clampString(raw.brand?.supportUrl, d.brand.supportUrl, 300),
      storeUrl: clampString(raw.brand?.storeUrl, d.brand.storeUrl, 300),
      logoPath: clampString(raw.brand?.logoPath, d.brand.logoPath, 500),
      bannerPath: clampString(raw.brand?.bannerPath, d.brand.bannerPath, 500),
    },
    theme: {
      primaryColor: clampHexColor(raw.theme?.primaryColor, d.theme.primaryColor),
      secondaryColor: clampHexColor(raw.theme?.secondaryColor, d.theme.secondaryColor),
      backgroundColor: clampHexColor(raw.theme?.backgroundColor, d.theme.backgroundColor),
      surfaceColor: clampHexColor(raw.theme?.surfaceColor, d.theme.surfaceColor),
      snowEnabledDefault:
        typeof raw.theme?.snowEnabledDefault === 'boolean'
          ? raw.theme.snowEnabledDefault
          : d.theme.snowEnabledDefault,
      snowIntensity:
        raw.theme?.snowIntensity === 'light' ||
        raw.theme?.snowIntensity === 'medium' ||
        raw.theme?.snowIntensity === 'blizzard'
          ? raw.theme.snowIntensity
          : d.theme.snowIntensity,
    },
    navigation: {
      homeLabel: clampString(raw.navigation?.homeLabel, d.navigation.homeLabel, 30),
      rulesLabel: clampString(raw.navigation?.rulesLabel, d.navigation.rulesLabel, 30),
      voteLabel: clampString(raw.navigation?.voteLabel, d.navigation.voteLabel, 30),
      storeLabel: clampString(raw.navigation?.storeLabel, d.navigation.storeLabel, 30),
      staffLabel: clampString(raw.navigation?.staffLabel, d.navigation.staffLabel, 30),
      applyLabel: clampString(raw.navigation?.applyLabel, d.navigation.applyLabel, 30),
      showRules:
        typeof raw.navigation?.showRules === 'boolean' ? raw.navigation.showRules : d.navigation.showRules,
      showVote:
        typeof raw.navigation?.showVote === 'boolean' ? raw.navigation.showVote : d.navigation.showVote,
      showStore:
        typeof raw.navigation?.showStore === 'boolean' ? raw.navigation.showStore : d.navigation.showStore,
      showStaff:
        typeof raw.navigation?.showStaff === 'boolean' ? raw.navigation.showStaff : d.navigation.showStaff,
      showApply:
        typeof raw.navigation?.showApply === 'boolean' ? raw.navigation.showApply : d.navigation.showApply,
      heroBannerEnabled:
        typeof raw.navigation?.heroBannerEnabled === 'boolean'
          ? raw.navigation.heroBannerEnabled
          : d.navigation.heroBannerEnabled,
      storeShowcaseEnabled:
        typeof raw.navigation?.storeShowcaseEnabled === 'boolean'
          ? raw.navigation.storeShowcaseEnabled
          : d.navigation.storeShowcaseEnabled,
      joinGuideEnabled:
        typeof raw.navigation?.joinGuideEnabled === 'boolean'
          ? raw.navigation.joinGuideEnabled
          : d.navigation.joinGuideEnabled,
    },
    home: {
      seasonBadge: clampString(raw.home?.seasonBadge, d.home.seasonBadge, 100),
      heroTitle: clampString(raw.home?.heroTitle, d.home.heroTitle, 120),
      heroSubtitle: clampString(raw.home?.heroSubtitle, d.home.heroSubtitle, 400),
      primaryCtaPrefix: clampString(raw.home?.primaryCtaPrefix, d.home.primaryCtaPrefix, 40),
      secondaryCtaLabel: clampString(raw.home?.secondaryCtaLabel, d.home.secondaryCtaLabel, 50),
      storeEyebrow: clampString(raw.home?.storeEyebrow, d.home.storeEyebrow, 80),
      storeTitle: clampString(raw.home?.storeTitle, d.home.storeTitle, 120),
      storeDescription: clampString(raw.home?.storeDescription, d.home.storeDescription, 400),
      storeHighlight1: clampString(raw.home?.storeHighlight1, d.home.storeHighlight1, 100),
      storeHighlight2: clampString(raw.home?.storeHighlight2, d.home.storeHighlight2, 100),
      storeCtaLabel: clampString(raw.home?.storeCtaLabel, d.home.storeCtaLabel, 50),
      joinTitle: clampString(raw.home?.joinTitle, d.home.joinTitle, 100),
      joinSubtitle: clampString(raw.home?.joinSubtitle, d.home.joinSubtitle, 160),
      joinSupportCta: clampString(raw.home?.joinSupportCta, d.home.joinSupportCta, 80),
      javaTitle: clampString(raw.home?.javaTitle, d.home.javaTitle, 80),
      javaSteps: Array.isArray(raw.home?.javaSteps)
        ? raw.home.javaSteps.slice(0, 8).map((s) => String(s).slice(0, 200))
        : [...d.home.javaSteps],
      bedrockTitle: clampString(raw.home?.bedrockTitle, d.home.bedrockTitle, 80),
      bedrockSteps: Array.isArray(raw.home?.bedrockSteps)
        ? raw.home.bedrockSteps.slice(0, 8).map((s) => String(s).slice(0, 200))
        : [...d.home.bedrockSteps],
    },
    footer: {
      playNowTitle: clampString(raw.footer?.playNowTitle, d.footer.playNowTitle, 60),
      playNowDescription: clampString(raw.footer?.playNowDescription, d.footer.playNowDescription, 300),
      linksTitle: clampString(raw.footer?.linksTitle, d.footer.linksTitle, 60),
      storeTitle: clampString(raw.footer?.storeTitle, d.footer.storeTitle, 60),
      storeDescription: clampString(raw.footer?.storeDescription, d.footer.storeDescription, 300),
      storeCtaLabel: clampString(raw.footer?.storeCtaLabel, d.footer.storeCtaLabel, 50),
      copyrightText: clampString(raw.footer?.copyrightText, d.footer.copyrightText, 120),
      affiliationText: clampString(raw.footer?.affiliationText, d.footer.affiliationText, 120),
    },
    rules: {
      pageTitle: clampString(raw.rules?.pageTitle, d.rules.pageTitle, 80),
      pageSubtitle: clampString(raw.rules?.pageSubtitle, d.rules.pageSubtitle, 200),
      overviewTitle: clampString(raw.rules?.overviewTitle, d.rules.overviewTitle, 100),
      lastUpdated: clampString(raw.rules?.lastUpdated, d.rules.lastUpdated, 80),
      intro: clampString(raw.rules?.intro, d.rules.intro, 600),
      disclaimer: clampString(raw.rules?.disclaimer, d.rules.disclaimer, 600),
      signOff: clampString(raw.rules?.signOff, d.rules.signOff, 200),
      teamName: clampString(raw.rules?.teamName, d.rules.teamName, 100),
      supportButtonText: clampString(raw.rules?.supportButtonText, d.rules.supportButtonText, 120),
      minecraftRules: Array.isArray(raw.rules?.minecraftRules)
        ? raw.rules.minecraftRules.slice(0, 30).map((r, i) => ({
            number: clampString(r?.number, String(i + 1).padStart(2, '0'), 10),
            title: clampString(r?.title, 'Rule', 80),
            summary: clampString(r?.summary, '', 400),
            severity: clampString(r?.severity, 'Warning', 60),
          }))
        : structuredClone(d.rules.minecraftRules),
      discordRules: Array.isArray(raw.rules?.discordRules)
        ? raw.rules.discordRules.slice(0, 30).map((r, i) => ({
            number: clampString(r?.number, String(i + 1).padStart(2, '0'), 10),
            title: clampString(r?.title, 'Rule', 80),
            summary: clampString(r?.summary, '', 400),
            severity: clampString(r?.severity, 'Warning', 60),
          }))
        : structuredClone(d.rules.discordRules),
    },
    vote: {
      pageTitle: clampString(raw.vote?.pageTitle, d.vote.pageTitle, 100),
      pageSubtitle: clampString(raw.vote?.pageSubtitle, d.vote.pageSubtitle, 240),
      bannerTitle: clampString(raw.vote?.bannerTitle, d.vote.bannerTitle, 140),
      bannerDescription: clampString(raw.vote?.bannerDescription, d.vote.bannerDescription, 260),
      milestone4Label: clampString(raw.vote?.milestone4Label, d.vote.milestone4Label, 100),
      milestone6Label: clampString(raw.vote?.milestone6Label, d.vote.milestone6Label, 100),
      portals: Array.isArray(raw.vote?.portals)
        ? raw.vote.portals.slice(0, 12).map((p, i) => ({
            id: clampNumber(p?.id, i + 1, 1, 100),
            label: clampString(p?.label, `VOTE #${i + 1}`, 30),
            siteName: clampString(p?.siteName, 'Vote Site', 60),
            reward: clampString(p?.reward, '1x Holiday Key', 80),
            cooldown: clampString(p?.cooldown, '24 Hours', 40),
            url: clampString(p?.url, `#vote-portal-${i + 1}`, 300),
          }))
        : structuredClone(d.vote.portals),
    },
    staff: {
      pageTitle: clampString(raw.staff?.pageTitle, d.staff.pageTitle, 100),
      pageSubtitle: clampString(raw.staff?.pageSubtitle, d.staff.pageSubtitle, 240),
      groups: Array.isArray(raw.staff?.groups)
        ? raw.staff.groups.slice(0, 12).map((g) => ({
            rank: clampString(g?.rank, 'Staff', 50),
            rankColor: clampHexColor(g?.rankColor, '#e11d48'),
            members: Array.isArray(g?.members)
              ? g.members.slice(0, 20).map((m) => ({
                  username: clampString(m?.username, 'Player', 32),
                  role: clampString(m?.role, 'Staff', 50),
                  specialty: clampString(m?.specialty, 'Community Support', 80),
                  hairColor: clampHexColor(m?.hairColor, '#7f1d1d'),
                  skinColor: clampHexColor(m?.skinColor, '#f5d0c5'),
                  eyeColor: clampHexColor(m?.eyeColor, '#0f172a'),
                  accentColor: clampHexColor(m?.accentColor, '#e11d48'),
                }))
              : [],
          }))
        : structuredClone(d.staff.groups),
    },
    apply: {
      hubTitle: clampString(raw.apply?.hubTitle, d.apply.hubTitle, 80),
      hubDescription: clampString(raw.apply?.hubDescription, d.apply.hubDescription, 300),
      closedMessage: clampString(raw.apply?.closedMessage, d.apply.closedMessage, 300),
      tracks: Array.isArray(raw.apply?.tracks)
        ? raw.apply.tracks.slice(0, 6).map((t) => ({
            id: t?.id === 'media' || t?.id === 'builder' ? t.id : 'helper',
            title: clampString(t?.title, 'Staff / Helper', 60),
            status: t?.status === 'CLOSED' ? 'CLOSED' : 'OPEN',
            summary: clampString(t?.summary, '', 300),
            requirements: Array.isArray(t?.requirements)
              ? t.requirements.slice(0, 10).map((r) => String(r).slice(0, 160))
              : [],
            eligibility: Array.isArray(t?.eligibility)
              ? t.eligibility.slice(0, 10).map((e) => String(e).slice(0, 160))
              : [],
          }))
        : structuredClone(d.apply.tracks),
    },
  };
}
