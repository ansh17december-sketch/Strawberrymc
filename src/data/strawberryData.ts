export type PageId = 'home' | 'rules' | 'vote' | 'staff' | 'apply' | 'owner';

export interface RuleEntry {
  number: string;
  title: string;
  summary: string;
  severity: string;
}

export interface VotePortal {
  id: number;
  label: string;
  siteName: string;
  reward: string;
  cooldown: string;
  url: string;
}

export interface StaffMember {
  username: string;
  role: string;
  specialty: string;
  hairColor: string;
  skinColor: string;
  eyeColor: string;
  accentColor: string;
}

export interface StaffGroup {
  rank: string;
  rankColor: string;
  members: StaffMember[];
}

export interface ApplicationTrack {
  id: 'helper' | 'media' | 'builder';
  title: string;
  status: 'OPEN' | 'CLOSED';
  summary: string;
  requirements: string[];
  eligibility: string[];
}

export interface SiteConfig {
  brand: {
    name: string;
    tagline: string;
    editionLabel: string;
    ip: string;
    bedrockPort: string;
    versions: string;
    playersOnline: number;
    discordOnline: number;
    discordInvite: string;
    discordUrl: string;
    supportUrl: string;
    storeUrl: string;
    logoPath: string;
    bannerPath: string;
  };
  theme: {
    primaryColor: string;
    secondaryColor: string;
    backgroundColor: string;
    surfaceColor: string;
    snowEnabledDefault: boolean;
    snowIntensity: 'light' | 'medium' | 'blizzard';
  };
  navigation: {
    homeLabel: string;
    rulesLabel: string;
    voteLabel: string;
    storeLabel: string;
    staffLabel: string;
    applyLabel: string;
    showRules: boolean;
    showVote: boolean;
    showStore: boolean;
    showStaff: boolean;
    showApply: boolean;
    heroBannerEnabled: boolean;
    storeShowcaseEnabled: boolean;
    joinGuideEnabled: boolean;
  };
  home: {
    seasonBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    primaryCtaPrefix: string;
    secondaryCtaLabel: string;
    storeEyebrow: string;
    storeTitle: string;
    storeDescription: string;
    storeHighlight1: string;
    storeHighlight2: string;
    storeCtaLabel: string;
    joinTitle: string;
    joinSubtitle: string;
    joinSupportCta: string;
    javaTitle: string;
    javaSteps: string[];
    bedrockTitle: string;
    bedrockSteps: string[];
  };
  footer: {
    playNowTitle: string;
    playNowDescription: string;
    linksTitle: string;
    storeTitle: string;
    storeDescription: string;
    storeCtaLabel: string;
    copyrightText: string;
    affiliationText: string;
  };
  rules: {
    pageTitle: string;
    pageSubtitle: string;
    overviewTitle: string;
    lastUpdated: string;
    intro: string;
    disclaimer: string;
    signOff: string;
    teamName: string;
    supportButtonText: string;
    minecraftRules: RuleEntry[];
    discordRules: RuleEntry[];
  };
  vote: {
    pageTitle: string;
    pageSubtitle: string;
    bannerTitle: string;
    bannerDescription: string;
    milestone4Label: string;
    milestone6Label: string;
    portals: VotePortal[];
  };
  staff: {
    pageTitle: string;
    pageSubtitle: string;
    groups: StaffGroup[];
  };
  apply: {
    hubTitle: string;
    hubDescription: string;
    closedMessage: string;
    tracks: ApplicationTrack[];
  };
}

export const SERVER_INFO = {
  name: 'StrawberryMC',
  ip: 'strawberrymc.fun',
  bedrockPort: '19132',
  versions: '1.20.1 – 26.3',
  tagline: 'Play • Explore • Enjoy',
  editionLabel: 'Winter Edition',
  discordInvite: 'discord.gg/8UzeEqMbJA',
  discordUrl: 'https://discord.gg/8UzeEqMbJA',
  supportUrl: 'https://discord.gg/8UzeEqMbJA',
  storeUrl: 'https://store.strawberrymc.fun',
  playersOnline: 742,
  discordOnline: 2480,
  logoPath: '/assets/aistudio/file_00000000046c821190c5bc3e685e0eb8_c6e5ec16.png',
  bannerPath: '/assets/aistudio/file_00000000f02082119caea24893425fec_2cb51771.png',
} as const;

export const RULES_OVERVIEW = {
  title: 'StrawberryMC Official Rules',
  lastUpdated: 'Last updated: 17 December 2026',
  intro:
    'Welcome to the official rules page for StrawberryMC. Here you will find our network-wide Minecraft guidelines and Discord server rules. Should you fail to abide by these rules, you may lose the ability to participate in our community.',
  disclaimer:
    'Please keep in mind at all times that members of our Staff team can issue disciplinary actions for offences not listed here, and that you are solely responsible for the security and integrity of your own account. If you wish to report a possible rule violation or appeal a punishment, please open a support ticket on our Discord server.',
  signOff: 'We hope you enjoy a safe, cozy, and festive experience on our server. Thank you!',
  teamName: 'StrawberryMC Management and Staff',
};

export const MINECRAFT_RULES: RuleEntry[] = [
  {
    number: '01',
    title: 'Fair Play & Modified Clients',
    summary:
      'Hacked clients, autoclickers, macros, x-ray texture packs, baritone, and unfair PvP modifications are strictly prohibited across all realms.',
    severity: '30d – Permanent Ban',
  },
  {
    number: '02',
    title: 'Respectful Chat & Community Conduct',
    summary:
      'Keep public chat welcoming. Hate speech, slurs, harassment, doxxing threats, and severe toxicity result in immediate mutes or network bans.',
    severity: 'Mute – Permanent Ban',
  },
  {
    number: '03',
    title: 'Bug Exploits & Duplication',
    summary:
      'Abusing server glitches, duplication exploits, or economy bugs is forbidden. Report issues immediately via Discord support tickets for a bug-hunter reward.',
    severity: 'Account Wipe / Ban',
  },
  {
    number: '04',
    title: 'Griefing & Scamming Guidelines',
    summary:
      'Raiding and PvP are permitted inside Frosted Lifesteal wilderness. Scamming real-world money, IRL trading, or griefing protected Spawn/Candy Cane Survival claims is prohibited.',
    severity: '7d – Permanent Ban',
  },
  {
    number: '05',
    title: 'Account Security & Alt Limits',
    summary:
      'You are responsible for your Minecraft account. Using alternate accounts to bypass bans, mutes, or farm holiday advent rewards is strictly disallowed.',
    severity: 'IP / Alt Blacklist',
  },
  {
    number: '06',
    title: 'Store Purchases & Chargebacks',
    summary:
      'All store purchases are final. Initiating a payment dispute or chargeback triggers an automatic, irreversible blacklist from StrawberryMC.',
    severity: 'Permanent Blacklist',
  },
];

export const DISCORD_RULES: RuleEntry[] = [
  {
    number: '01',
    title: 'Discord Terms of Service',
    summary:
      'All members must comply with Discord’s official Terms of Service and Community Guidelines, including minimum age requirements.',
    severity: 'Discord Ban',
  },
  {
    number: '02',
    title: 'Channel Etiquette & No Spam',
    summary:
      'Keep messages on topic, avoid flooding text or voice channels, and do not ping Staff or Owners unnecessarily.',
    severity: 'Timeout / Kick',
  },
  {
    number: '03',
    title: 'No Unsolicited Advertising',
    summary:
      'Advertising other Minecraft servers, Discord invites, or suspicious links in public channels or member DMs is strictly prohibited.',
    severity: 'Permanent Ban',
  },
  {
    number: '04',
    title: 'Support Ticket Honesty',
    summary:
      'Provide accurate screenshots, transaction IDs, or evidence when opening a ticket. Troll tickets or falsified reports delay help for real players.',
    severity: 'Ticket Blacklist',
  },
  {
    number: '05',
    title: 'Safe-for-Work Content Only',
    summary:
      'NSFW images, gore, offensive usernames, and malicious downloads are banned across all channels, avatars, and voice streams.',
    severity: 'Permanent Ban',
  },
];

export const VOTE_PORTALS: VotePortal[] = [
  {
    id: 1,
    label: 'VOTE #1',
    siteName: 'MinecraftServers.org',
    reward: '1x Holiday Vote Key + $250',
    cooldown: '24 Hours',
    url: '#vote-portal-1',
  },
  {
    id: 2,
    label: 'VOTE #2',
    siteName: 'Minecraft-MP.com',
    reward: '1x Holiday Vote Key + $250',
    cooldown: '24 Hours',
    url: '#vote-portal-2',
  },
  {
    id: 3,
    label: 'VOTE #3',
    siteName: 'TopG.org',
    reward: '1x Holiday Vote Key + 50 Coins',
    cooldown: '24 Hours',
    url: '#vote-portal-3',
  },
  {
    id: 4,
    label: 'VOTE #4',
    siteName: 'Minecraft-Server-List',
    reward: '1x Holiday Vote Key + $250',
    cooldown: '24 Hours',
    url: '#vote-portal-4',
  },
  {
    id: 5,
    label: 'VOTE #5',
    siteName: 'PlanetMinecraft',
    reward: '1x Holiday Vote Key + Snowball Pet XP',
    cooldown: '24 Hours',
    url: '#vote-portal-5',
  },
  {
    id: 6,
    label: 'VOTE #6',
    siteName: 'Minecraft.Menu',
    reward: '1x Holiday Vote Key + Lucky Spin',
    cooldown: '24 Hours',
    url: '#vote-portal-6',
  },
];

export const STAFF_GROUPS: StaffGroup[] = [
  {
    rank: 'Owner',
    rankColor: '#ef4444',
    members: [
      {
        username: 'BerryKing',
        role: 'Network Owner',
        specialty: 'Vision, Infrastructure & Community',
        hairColor: '#7f1d1d',
        skinColor: '#f5d0c5',
        eyeColor: '#dc2626',
        accentColor: '#e11d48',
      },
      {
        username: 'FrostQueen',
        role: 'Co-Owner',
        specialty: 'Events, Store & Operations',
        hairColor: '#e0f2fe',
        skinColor: '#fde8e8',
        eyeColor: '#0284c7',
        accentColor: '#38bdf8',
      },
    ],
  },
  {
    rank: 'Manager',
    rankColor: '#f97316',
    members: [
      {
        username: 'SnowflakeDev',
        role: 'Network Manager',
        specialty: 'Staff Coordination & Balance',
        hairColor: '#334155',
        skinColor: '#f3d2c1',
        eyeColor: '#0f172a',
        accentColor: '#f97316',
      },
      {
        username: 'CandyCaneMC',
        role: 'Community Manager',
        specialty: 'Media Team & Discord Events',
        hairColor: '#be123c',
        skinColor: '#fae5d3',
        eyeColor: '#10b981',
        accentColor: '#f43f5e',
      },
    ],
  },
  {
    rank: 'Senior Administrator',
    rankColor: '#fb7185',
    members: [
      {
        username: 'IcicleGuard',
        role: 'Senior Admin',
        specialty: 'Frosted Lifesteal Lead',
        hairColor: '#1e293b',
        skinColor: '#eac0a2',
        eyeColor: '#38bdf8',
        accentColor: '#fb7185',
      },
      {
        username: 'HollyCraft',
        role: 'Senior Admin',
        specialty: 'Earth SMP & Economy',
        hairColor: '#065f46',
        skinColor: '#f5d0c5',
        eyeColor: '#059669',
        accentColor: '#10b981',
      },
    ],
  },
  {
    rank: 'Developer',
    rankColor: '#38bdf8',
    members: [
      {
        username: 'PixelSleigh',
        role: 'Lead Plugin Dev',
        specialty: 'Custom Enchantments & Bosses',
        hairColor: '#0f172a',
        skinColor: '#f1c6b1',
        eyeColor: '#38bdf8',
        accentColor: '#0ea5e9',
      },
      {
        username: 'GlazePacket',
        role: 'Systems Dev',
        specialty: 'Anti-Cheat & Cross-Play Proxy',
        hairColor: '#475569',
        skinColor: '#e8beac',
        eyeColor: '#eab308',
        accentColor: '#38bdf8',
      },
    ],
  },
  {
    rank: 'Moderator',
    rankColor: '#10b981',
    members: [
      {
        username: 'MistletoePvP',
        role: 'Senior Moderator',
        specialty: 'Ban Appeals & SS Checks',
        hairColor: '#78350f',
        skinColor: '#f3d2c1',
        eyeColor: '#10b981',
        accentColor: '#10b981',
      },
      {
        username: 'GingerBreadz',
        role: 'Moderator',
        specialty: 'Chat & Ticket Support',
        hairColor: '#b45309',
        skinColor: '#f6d5c3',
        eyeColor: '#7c2d12',
        accentColor: '#34d399',
      },
      {
        username: 'WinterSpark',
        role: 'Moderator',
        specialty: 'Candy Cane Survival',
        hairColor: '#cbd5e1',
        skinColor: '#f5d0c5',
        eyeColor: '#2563eb',
        accentColor: '#34d399',
      },
    ],
  },
  {
    rank: 'Helper',
    rankColor: '#eab308',
    members: [
      {
        username: 'BerryHelper',
        role: 'Trial Helper',
        specialty: 'New Player Onboarding',
        hairColor: '#9f1239',
        skinColor: '#fde8e8',
        eyeColor: '#e11d48',
        accentColor: '#eab308',
      },
      {
        username: 'TinselToast',
        role: 'Helper',
        specialty: 'Peppermint FFA',
        hairColor: '#ca8a04',
        skinColor: '#f3d2c1',
        eyeColor: '#0f172a',
        accentColor: '#facc15',
      },
    ],
  },
];

export const APPLICATION_TRACKS: ApplicationTrack[] = [
  {
    id: 'helper',
    title: 'Staff / Helper',
    status: 'OPEN',
    summary:
      'StrawberryMC Staff moderate in-game chat, assist new Java & Bedrock players, and protect fair gameplay across our winter realms.',
    requirements: [
      'Minimum age of 14 years old with working microphone',
      'Clean reputation and no major punishments in the last 60 days',
      'Strong knowledge of StrawberryMC rules and commands',
      'At least 6 hours of weekly activity across realms & Discord',
    ],
    eligibility: [
      'All accepted staff begin as Trial Helper for 14 days',
      'Active mentors guide you through ticket & moderation tools',
    ],
  },
  {
    id: 'media',
    title: 'Media Creator',
    status: 'OPEN',
    summary:
      'Members of the StrawberryMC Media Team record YouTube, TikTok, or Twitch content on our network and receive exclusive creator perks.',
    requirements: [
      'Clean reputation & organic audience engagement',
      'At least one published StrawberryMC video or stream',
      '720p 30 FPS minimum video quality (1080p 60 FPS recommended)',
      'No excessive minor punishments in the last 30 days',
    ],
    eligibility: [
      'Smol Rank: 200+ subscribers & 200+ average views',
      'Media Rank: 1,000+ subscribers & 1,500+ average views',
      'Streamers: minimum 5 streaming hours on StrawberryMC',
    ],
  },
  {
    id: 'builder',
    title: 'Holiday Builder',
    status: 'CLOSED',
    summary:
      'Builders design seasonal spawns, custom bosses arenas, and festive event maps using WorldEdit and Axiom.',
    requirements: [
      'Portfolio of at least 3 original Minecraft builds',
      'Proficiency with WorldEdit or Axiom tooling',
    ],
    eligibility: [
      'Seasonal builder applications reopen in January 2027',
    ],
  },
];

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brand: {
    name: SERVER_INFO.name,
    tagline: SERVER_INFO.tagline,
    editionLabel: SERVER_INFO.editionLabel,
    ip: SERVER_INFO.ip,
    bedrockPort: SERVER_INFO.bedrockPort,
    versions: SERVER_INFO.versions,
    playersOnline: SERVER_INFO.playersOnline,
    discordOnline: SERVER_INFO.discordOnline,
    discordInvite: SERVER_INFO.discordInvite,
    discordUrl: SERVER_INFO.discordUrl,
    supportUrl: SERVER_INFO.supportUrl,
    storeUrl: SERVER_INFO.storeUrl,
    logoPath: SERVER_INFO.logoPath,
    bannerPath: SERVER_INFO.bannerPath,
  },
  theme: {
    primaryColor: '#e11d48',
    secondaryColor: '#10b981',
    backgroundColor: '#0e0709',
    surfaceColor: '#160a0e',
    snowEnabledDefault: true,
    snowIntensity: 'medium',
  },
  navigation: {
    homeLabel: 'Home',
    rulesLabel: 'Rules',
    voteLabel: 'Vote',
    storeLabel: 'Store',
    staffLabel: 'Staff',
    applyLabel: 'Apply',
    showRules: true,
    showVote: true,
    showStore: true,
    showStaff: true,
    showApply: true,
    heroBannerEnabled: true,
    storeShowcaseEnabled: true,
    joinGuideEnabled: true,
  },
  home: {
    seasonBadge: 'Christmas Season Event Live · Java & Bedrock Cross-Play',
    heroTitle: 'Welcome to StrawberryMC Winter Wonderland',
    heroSubtitle:
      'Play, explore, and enjoy across Java & Bedrock (1.20.1 – 26.3). Vote daily for festive crate keys, explore seasonal events, and join our winter community.',
    primaryCtaPrefix: 'Play',
    secondaryCtaLabel: 'Visit Official Store',
    storeEyebrow: 'Official StrawberryMC Store · Winter Collection',
    storeTitle: 'Ranks, Holiday Crate Keys & Berry Coins',
    storeDescription:
      'Support the StrawberryMC network and unlock lifetime ranks, festive crate keys, and seasonal cosmetics directly on our official storefront.',
    storeHighlight1: 'Instant automated delivery (1–20 mins)',
    storeHighlight2: 'Secure checkout · Java & Bedrock',
    storeCtaLabel: 'Open Official Store',
    joinTitle: 'How to Join StrawberryMC',
    joinSubtitle: 'Supports Minecraft Java & Bedrock Editions (1.20.1 – 26.3).',
    joinSupportCta: 'Having trouble joining? Open Support Ticket',
    javaTitle: '01. Minecraft Java Edition',
    javaSteps: [
      'Launch Minecraft Java (1.20.1 – 26.3) and select Multiplayer.',
      'Click “Add Server” and name it StrawberryMC.',
      'Enter Server Address: strawberrymc.fun',
      'Click Done and join to receive your Winter Starter Kit.',
    ],
    bedrockTitle: '02. Minecraft Bedrock Edition (PC, Console, Mobile)',
    bedrockSteps: [
      'Open Minecraft Bedrock, press Play, and go to the Servers tab.',
      'Scroll to “Add Server” at the bottom of the list.',
      'Set Address to strawberrymc.fun and Port to 19132.',
      'Save and hop straight into the Frosted Strawberry Spawn!',
    ],
  },
  footer: {
    playNowTitle: 'Play Now',
    playNowDescription:
      'Start your winter journey today! Join StrawberryMC now to play Frosted Lifesteal, Winter Earth SMP, Candy Cane Survival, and Peppermint FFA.',
    linksTitle: 'Links',
    storeTitle: 'Official Store',
    storeDescription:
      'Purchase lifetime ranks, holiday crate keys, and Berry Coins with instant automated delivery across Java & Bedrock.',
    storeCtaLabel: 'Open Official Store',
    copyrightText: 'StrawberryMC © 2026. All rights reserved.',
    affiliationText: 'Not affiliated with Mojang or Microsoft.',
  },
  rules: {
    pageTitle: 'Rules',
    pageSubtitle: 'Official network-wide guidelines for StrawberryMC realms and Discord.',
    overviewTitle: RULES_OVERVIEW.title,
    lastUpdated: RULES_OVERVIEW.lastUpdated,
    intro: RULES_OVERVIEW.intro,
    disclaimer: RULES_OVERVIEW.disclaimer,
    signOff: RULES_OVERVIEW.signOff,
    teamName: RULES_OVERVIEW.teamName,
    supportButtonText: 'Click to join the StrawberryMC Support server on Discord',
    minecraftRules: MINECRAFT_RULES,
    discordRules: DISCORD_RULES,
  },
  vote: {
    pageTitle: 'Vote for StrawberryMC!',
    pageSubtitle:
      'Support the network daily and claim festive rewards across Frosted Lifesteal and Earth SMP.',
    bannerTitle: 'You can receive up to 6 HOLIDAY VOTE KEYS by voting for our server!',
    bannerDescription:
      'Bonus December Streak: Vote on 4+ portals for +1 Extra Santa Key, or complete all 6/6 for the Mega Snowball Bundle!',
    milestone4Label: '4+ Votes: Bonus Santa Key',
    milestone6Label: '6/6 Votes: Mega Snowball Bundle',
    portals: VOTE_PORTALS,
  },
  staff: {
    pageTitle: 'StrawberryMC Staff Team',
    pageSubtitle:
      'Meet the dedicated owners, managers, developers, and moderators keeping our winter realms safe.',
    groups: STAFF_GROUPS,
  },
  apply: {
    hubTitle: 'Recruitment Hub',
    hubDescription:
      'Welcome to the official recruitment hub of StrawberryMC! Ensure your Discord DMs are enabled before submitting.',
    closedMessage:
      'Applications for this role are currently closed. Check back soon or apply for another open position!',
    tracks: APPLICATION_TRACKS,
  },
};
