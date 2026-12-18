export interface UsernameValidationResult {
  valid: boolean;
  normalized: string;
  error: string | null;
}

export interface ApplicationFormInput {
  trackId: 'helper' | 'media' | 'builder';
  username: string;
  discordTag: string;
  age: string;
  portfolioOrChannel: string;
  motivation: string;
}

export interface ApplicationValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ApplicationFormInput, string>>;
}

export interface VoteProgressSummary {
  claimedCount: number;
  totalSites: number;
  totalKeysEarned: number;
  holidayBonusUnlocked: boolean;
  megaBundleUnlocked: boolean;
}

export function validateMinecraftUsername(
  rawUsername: string,
  edition: 'java' | 'bedrock'
): UsernameValidationResult {
  const trimmed = rawUsername.trim();
  if (!trimmed) {
    return {
      valid: false,
      normalized: '',
      error: 'Please enter your Minecraft username first.',
    };
  }

  if (edition === 'java') {
    const javaPattern = /^[a-zA-Z0-9_]{3,16}$/;
    if (!javaPattern.test(trimmed)) {
      return {
        valid: false,
        normalized: trimmed,
        error: 'Java usernames must be 3–16 characters (letters, numbers, underscores).',
      };
    }
    return { valid: true, normalized: trimmed, error: null };
  }

  const bedrockPattern = /^\.?[a-zA-Z0-9_ ]{3,16}$/;
  if (!bedrockPattern.test(trimmed)) {
    return {
      valid: false,
      normalized: trimmed,
      error: 'Bedrock gamertags must be 3–16 characters.',
    };
  }
  const normalized = trimmed.startsWith('.') ? trimmed : `.${trimmed}`;
  return { valid: true, normalized, error: null };
}

export function calculateVoteProgress(
  claimedIds: number[],
  totalSites: number = 6
): VoteProgressSummary {
  const uniqueClaimed = Array.from(new Set(claimedIds)).filter(
    (id) => id >= 1 && id <= totalSites
  );
  const claimedCount = uniqueClaimed.length;
  const holidayBonusUnlocked = claimedCount >= 4;
  const megaBundleUnlocked = claimedCount >= totalSites;
  const bonusKeys = (holidayBonusUnlocked ? 1 : 0) + (megaBundleUnlocked ? 1 : 0);

  return {
    claimedCount,
    totalSites,
    totalKeysEarned: claimedCount + bonusKeys,
    holidayBonusUnlocked,
    megaBundleUnlocked,
  };
}

export function validateApplicationForm(
  form: ApplicationFormInput
): ApplicationValidationResult {
  const errors: Partial<Record<keyof ApplicationFormInput, string>> = {};

  if (!form.username.trim() || form.username.trim().length < 3) {
    errors.username = 'Enter your in-game Minecraft username (min 3 characters).';
  }

  if (!form.discordTag.trim() || form.discordTag.trim().length < 2) {
    errors.discordTag = 'Enter your Discord username so staff can contact you.';
  }

  const parsedAge = Number(form.age);
  if (!form.age.trim() || Number.isNaN(parsedAge) || parsedAge < 13 || parsedAge > 99) {
    errors.age = 'Applicants must be between 13 and 99 years old.';
  }

  if (form.trackId === 'media' && !form.portfolioOrChannel.trim()) {
    errors.portfolioOrChannel = 'Please provide your YouTube, TikTok, or Twitch channel link.';
  }

  if (!form.motivation.trim() || form.motivation.trim().length < 20) {
    errors.motivation = 'Please write at least 20 characters explaining why you want to join.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
