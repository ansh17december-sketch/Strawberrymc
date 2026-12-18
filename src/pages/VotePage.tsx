import { useState } from 'react';
import { CheckCircle2, ExternalLink, Gift, KeyRound, Snowflake } from 'lucide-react';
import { useAuthAndSite } from '../context/AuthAndSiteContext';
import { calculateVoteProgress, validateMinecraftUsername } from '../utils/strawberryLogic';

interface VotePageProps {
  username: string;
  edition: 'java' | 'bedrock';
  onUpdatePlayer: (username: string, edition: 'java' | 'bedrock') => void;
  claimedVotes: number[];
  onToggleVoteClaim: (portalId: number) => void;
}

export default function VotePage({
  username,
  edition,
  onUpdatePlayer,
  claimedVotes,
  onToggleVoteClaim,
}: VotePageProps) {
  const [inputName, setInputName] = useState(username);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [lastClaimMessage, setLastClaimMessage] = useState<string | null>(null);
  const { siteConfig } = useAuthAndSite();
  const { vote } = siteConfig;

  const progress = calculateVoteProgress(claimedVotes, Math.max(1, vote.portals.length));

  const handleVoteClick = (portalId: number, siteName: string) => {
    const check = validateMinecraftUsername(inputName, edition);
    if (!check.valid) {
      setValidationError(check.error);
      return;
    }

    setValidationError(null);
    onUpdatePlayer(check.normalized, edition);
    onToggleVoteClaim(portalId);
    setLastClaimMessage(
      `Vote #${portalId} (${siteName}) recorded for ${check.normalized}! Use /vote in-game to open your Holiday Crate.`
    );
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      <div className="rounded-2xl border border-rose-900/60 bg-[var(--sbmc-surface)] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-rose-950/80 pb-6 md:flex-row md:items-center">
          <div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white">
              {vote.pageTitle}
            </h1>
            <p className="mt-1 text-sm text-rose-100/75">{vote.pageSubtitle}</p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-950/30 px-4 py-2.5 text-xs font-semibold text-amber-200 tabular-nums">
            <KeyRound className="h-4 w-4 text-amber-300" aria-hidden="true" />
            <span>{progress.totalKeysEarned} Holiday Keys Earned Today</span>
          </div>
        </div>

        {/* Reward Highlight Banner */}
        <div className="mt-6 flex flex-col items-start gap-4 rounded-xl border border-rose-800/50 bg-gradient-to-r from-rose-950/60 via-[#220c13] to-emerald-950/40 p-5 sm:flex-row sm:items-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-600/25 border border-rose-400/40 text-amber-300">
            <Gift className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <div className="font-display text-base font-bold text-white">{vote.bannerTitle}</div>
            <p className="text-xs text-rose-100/75">{vote.bannerDescription}</p>
          </div>
        </div>

        {/* Player IGN Input */}
        <div className="mt-6 rounded-xl border border-rose-950/80 bg-[#12070a] p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="flex-1">
              <label
                htmlFor="vote-username-input"
                className="block text-xs font-semibold text-rose-100/80"
              >
                Minecraft Username (Case-Sensitive)
              </label>
              <input
                id="vote-username-input"
                type="text"
                value={inputName}
                onChange={(e) => {
                  setInputName(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                placeholder={edition === 'bedrock' ? '.YourGamertag' : 'YourMinecraftIGN'}
                className="mt-1.5 w-full rounded-lg border border-rose-900/70 bg-[#1b0b10] px-3.5 py-2.5 text-sm text-white placeholder:text-rose-200/35 focus:border-rose-400 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1 rounded-lg border border-rose-900/70 bg-[#1b0b10] p-1">
              <button
                type="button"
                onClick={() => onUpdatePlayer(inputName, 'java')}
                className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  edition === 'java'
                    ? 'bg-[var(--sbmc-primary)] text-white'
                    : 'text-rose-100/70 hover:text-white'
                }`}
              >
                Java Edition
              </button>
              <button
                type="button"
                onClick={() => onUpdatePlayer(inputName, 'bedrock')}
                className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  edition === 'bedrock'
                    ? 'bg-[var(--sbmc-primary)] text-white'
                    : 'text-rose-100/70 hover:text-white'
                }`}
              >
                Bedrock Edition
              </button>
            </div>
          </div>

          {validationError && (
            <p role="alert" className="mt-2 text-xs font-medium text-rose-400">
              {validationError}
            </p>
          )}
          {lastClaimMessage && !validationError && (
            <p role="status" className="mt-2 text-xs font-medium text-emerald-300">
              {lastClaimMessage}
            </p>
          )}
        </div>

        {/* Vote Portals Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {vote.portals.map((portal) => {
            const isClaimed = claimedVotes.includes(portal.id);
            return (
              <button
                key={portal.id}
                type="button"
                onClick={() => handleVoteClick(portal.id, portal.siteName)}
                className={`flex flex-col justify-between gap-3 rounded-xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-rose-400 ${
                  isClaimed
                    ? 'border-emerald-500/60 bg-emerald-950/25'
                    : 'border-rose-900/60 bg-[#12070a] hover:border-rose-500/70 hover:-translate-y-0.5'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-white">
                    {portal.label}
                  </span>
                  {isClaimed ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Voted</span>
                    </span>
                  ) : (
                    <ExternalLink className="h-4 w-4 text-rose-300" aria-hidden="true" />
                  )}
                </div>

                <div>
                  <div className="text-sm font-semibold text-rose-100">{portal.siteName}</div>
                  <div className="mt-0.5 text-xs text-amber-300">{portal.reward}</div>
                </div>

                <div className="text-[11px] text-rose-200/60">Cooldown: {portal.cooldown}</div>
              </button>
            );
          })}
        </div>

        {/* Streak Milestones */}
        <div className="mt-6 flex flex-col justify-between gap-3 rounded-xl border border-rose-950/80 bg-[#12070a] p-4 text-xs sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-rose-100/80 tabular-nums">
            <Snowflake className="h-4 w-4 text-sky-300" aria-hidden="true" />
            <span>
              Daily Progress:{' '}
              <strong className="text-white">
                {progress.claimedCount}/{progress.totalSites}
              </strong>{' '}
              portals completed
            </span>
          </div>
          <div className="flex flex-wrap gap-4 text-xs">
            <span
              className={
                progress.holidayBonusUnlocked
                  ? 'text-emerald-300 font-semibold'
                  : 'text-rose-200/60'
              }
            >
              {vote.milestone4Label} {progress.holidayBonusUnlocked ? '(Unlocked)' : ''}
            </span>
            <span
              className={
                progress.megaBundleUnlocked ? 'text-amber-300 font-semibold' : 'text-rose-200/60'
              }
            >
              {vote.milestone6Label} {progress.megaBundleUnlocked ? '(Unlocked)' : ''}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
