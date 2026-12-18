import { useEffect, useState } from 'react';
import { CheckCircle2, ClipboardCheck, Send } from 'lucide-react';
import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { ApplicationTrack } from '../data/strawberryData';
import { useAuthAndSite } from '../context/AuthAndSiteContext';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  ApplicationFormInput,
  validateApplicationForm,
} from '../utils/strawberryLogic';

interface SubmittedAppRecord {
  id: string;
  trackTitle: string;
  username: string;
  submittedAt: string;
  status?: 'PENDING' | 'APPROVED' | 'DECLINED';
}

export default function ApplyPage() {
  const { authReady, user, siteConfig } = useAuthAndSite();
  const { apply } = siteConfig;
  const tracks = apply.tracks;

  const [selectedTrackId, setSelectedTrackId] = useState<ApplicationTrack['id']>('helper');
  const [form, setForm] = useState<ApplicationFormInput>({
    trackId: 'helper',
    username: '',
    discordTag: '',
    age: '',
    portfolioOrChannel: '',
    motivation: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ApplicationFormInput, string>>
  >({});
  const [submissions, setSubmissions] = useState<SubmittedAppRecord[]>(() => {
    try {
      const saved = localStorage.getItem('sbmc_applications');
      return saved ? (JSON.parse(saved) as SubmittedAppRecord[]) : [];
    } catch {
      return [];
    }
  });
  const [justSubmitted, setJustSubmitted] = useState<SubmittedAppRecord | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // When authenticated, load the user's own Firestore applications
  useEffect(() => {
    if (!authReady || !user) return;
    let cancelled = false;
    const loadOwnApps = async () => {
      try {
        const q = query(
          collection(db, 'applications'),
          where('applicantUid', '==', user.uid),
          orderBy('createdAt', 'desc'),
          limit(10)
        );
        const snap = await getDocs(q);
        if (!cancelled && !snap.empty) {
          const remote: SubmittedAppRecord[] = snap.docs.map((d) => {
            const data = d.data() as {
              id: string;
              trackTitle: string;
              username: string;
              status?: 'PENDING' | 'APPROVED' | 'DECLINED';
            };
            return {
              id: data.id,
              trackTitle: data.trackTitle,
              username: data.username,
              submittedAt: 'Synced',
              status: data.status,
            };
          });
          setSubmissions(remote);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'applications');
      }
    };
    void loadOwnApps();
    return () => {
      cancelled = true;
    };
  }, [authReady, user]);

  const selectedTrack = tracks.find((t) => t.id === selectedTrackId) ?? tracks[0];

  const handleTrackSelect = (trackId: ApplicationTrack['id']) => {
    setSelectedTrackId(trackId);
    setForm((prev) => ({ ...prev, trackId }));
    setErrors({});
    setJustSubmitted(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTrack || selectedTrack.status === 'CLOSED') return;

    const validation = validateApplicationForm({
      ...form,
      trackId: selectedTrackId,
    });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    const appId = `APP-${Math.floor(1000 + Math.random() * 9000)}-${Date.now().toString(36).slice(-4)}`;
    const record: SubmittedAppRecord = {
      id: appId,
      trackTitle: selectedTrack.title,
      username: form.username.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'PENDING',
    };

    try {
      if (user) {
        await setDoc(doc(db, 'applications', appId), {
          id: appId,
          applicantUid: user.uid,
          trackId: selectedTrackId,
          trackTitle: selectedTrack.title.slice(0, 60),
          username: form.username.trim().slice(0, 32),
          discordTag: form.discordTag.trim().slice(0, 64),
          age: form.age.trim().slice(0, 10),
          portfolioOrChannel: form.portfolioOrChannel.trim().slice(0, 300),
          motivation: form.motivation.trim().slice(0, 1500),
          status: 'PENDING',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      const next = [record, ...submissions];
      setSubmissions(next);
      try {
        localStorage.setItem('sbmc_applications', JSON.stringify(next));
      } catch {
        // ignore storage quota
      }
      setJustSubmitted(record);
      setForm({
        trackId: selectedTrackId,
        username: '',
        discordTag: '',
        age: '',
        portfolioOrChannel: '',
        motivation: '',
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `applications/${appId}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (!selectedTrack) return null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Sidebar: Recruitment Hub Info & Tracks */}
        <aside className="rounded-2xl border border-rose-900/60 bg-[var(--sbmc-surface)] p-6 lg:col-span-4 space-y-6">
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-white">
              {apply.hubTitle}
            </h1>
            <p className="mt-1 text-sm text-rose-100/75">{apply.hubDescription}</p>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-rose-200/70">Open Positions</div>
            {tracks.map((track) => {
              const isSelected = track.id === selectedTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => handleTrackSelect(track.id)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
                    isSelected
                      ? 'border-rose-500 bg-rose-600/20 text-white'
                      : 'border-rose-950/80 bg-[#12070a] text-rose-100/75 hover:text-white'
                  }`}
                >
                  <span className="font-display text-sm font-bold">{track.title}</span>
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      track.status === 'OPEN' ? 'text-emerald-300' : 'text-rose-300/70'
                    }`}
                  >
                    {track.status}
                  </span>
                </button>
              );
            })}
          </div>

          {submissions.length > 0 && (
            <div className="border-t border-rose-950/80 pt-4 space-y-2">
              <div className="text-xs font-semibold text-rose-200/70">Your Recent Submissions</div>
              <ul className="space-y-2">
                {submissions.slice(0, 3).map((sub) => (
                  <li
                    key={sub.id}
                    className="rounded-lg border border-rose-950/80 bg-[#12070a] px-3 py-2 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2 font-semibold text-white">
                      <span className="truncate">
                        {sub.trackTitle} · {sub.username}
                      </span>
                      {sub.status && (
                        <span className="font-mono text-[10px] text-amber-300">
                          {sub.status}
                        </span>
                      )}
                    </div>
                    <div className="text-rose-200/60">
                      {sub.id} · {sub.submittedAt}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        {/* Main Panel: Track Requirements + Application Form */}
        <div className="rounded-2xl border border-rose-900/60 bg-[var(--sbmc-surface)] p-6 sm:p-8 lg:col-span-8 space-y-6">
          <div className="flex flex-col justify-between gap-2 border-b border-rose-950/80 pb-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                {selectedTrack.title} Application
              </h2>
              <p className="mt-1 text-sm text-rose-100/75">{selectedTrack.summary}</p>
            </div>
            <span
              className={`font-mono text-xs font-bold self-start sm:self-center ${
                selectedTrack.status === 'OPEN' ? 'text-emerald-300' : 'text-rose-400'
              }`}
            >
              Status: {selectedTrack.status}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-rose-950/80 bg-[#12070a] p-4 space-y-2">
              <h3 className="font-display text-sm font-bold text-white">Requirements</h3>
              <ul className="space-y-1.5 text-xs leading-relaxed text-rose-100/75">
                {selectedTrack.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2">
                    <ClipboardCheck
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400"
                      aria-hidden="true"
                    />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-rose-950/80 bg-[#12070a] p-4 space-y-2">
              <h3 className="font-display text-sm font-bold text-white">Rank &amp; Trial Info</h3>
              <ul className="space-y-1.5 text-xs leading-relaxed text-rose-100/75">
                {selectedTrack.eligibility.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {justSubmitted && (
            <div
              role="status"
              className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-4 text-sm text-emerald-200"
            >
              Application <strong className="font-mono text-white">{justSubmitted.id}</strong>{' '}
              received for <strong>{justSubmitted.username}</strong> ({justSubmitted.trackTitle}).
              Keep your Discord DMs open for our recruitment team!
            </div>
          )}

          {selectedTrack.status === 'CLOSED' ? (
            <div className="rounded-xl border border-rose-900/60 bg-[#12070a] p-6 text-center text-sm text-rose-100/75">
              {apply.closedMessage}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="apply-username"
                    className="block text-xs font-semibold text-rose-100/80"
                  >
                    Minecraft Username
                  </label>
                  <input
                    id="apply-username"
                    type="text"
                    value={form.username}
                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                    placeholder="BerryPlayer"
                    className="mt-1.5 w-full rounded-lg border border-rose-900/70 bg-[#12070a] px-3 py-2 text-sm text-white focus:border-rose-400 focus:outline-none"
                  />
                  {errors.username && (
                    <p className="mt-1 text-xs text-rose-400">{errors.username}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="apply-discord"
                    className="block text-xs font-semibold text-rose-100/80"
                  >
                    Discord Username
                  </label>
                  <input
                    id="apply-discord"
                    type="text"
                    value={form.discordTag}
                    onChange={(e) => setForm({ ...form, discordTag: e.target.value })}
                    placeholder="berryplayer"
                    className="mt-1.5 w-full rounded-lg border border-rose-900/70 bg-[#12070a] px-3 py-2 text-sm text-white focus:border-rose-400 focus:outline-none"
                  />
                  {errors.discordTag && (
                    <p className="mt-1 text-xs text-rose-400">{errors.discordTag}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="apply-age"
                    className="block text-xs font-semibold text-rose-100/80"
                  >
                    Age
                  </label>
                  <input
                    id="apply-age"
                    type="number"
                    min={13}
                    max={99}
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                    placeholder="16"
                    className="mt-1.5 w-full rounded-lg border border-rose-900/70 bg-[#12070a] px-3 py-2 text-sm text-white focus:border-rose-400 focus:outline-none"
                  />
                  {errors.age && <p className="mt-1 text-xs text-rose-400">{errors.age}</p>}
                </div>
              </div>

              {selectedTrackId === 'media' && (
                <div>
                  <label
                    htmlFor="apply-channel"
                    className="block text-xs font-semibold text-rose-100/80"
                  >
                    YouTube / TikTok / Twitch Channel Link
                  </label>
                  <input
                    id="apply-channel"
                    type="url"
                    value={form.portfolioOrChannel}
                    onChange={(e) =>
                      setForm({ ...form, portfolioOrChannel: e.target.value })
                    }
                    placeholder="https://youtube.com/@yourchannel"
                    className="mt-1.5 w-full rounded-lg border border-rose-900/70 bg-[#12070a] px-3 py-2 text-sm text-white focus:border-rose-400 focus:outline-none"
                  />
                  {errors.portfolioOrChannel && (
                    <p className="mt-1 text-xs text-rose-400">{errors.portfolioOrChannel}</p>
                  )}
                </div>
              )}

              <div>
                <label
                  htmlFor="apply-motivation"
                  className="block text-xs font-semibold text-rose-100/80"
                >
                  Why do you want to join the {selectedTrack.title} team?
                </label>
                <textarea
                  id="apply-motivation"
                  rows={4}
                  value={form.motivation}
                  onChange={(e) => setForm({ ...form, motivation: e.target.value })}
                  placeholder="Share your experience, favorite realm, and how you plan to help the community..."
                  className="mt-1.5 w-full rounded-lg border border-rose-900/70 bg-[#12070a] px-3 py-2 text-sm text-white focus:border-rose-400 focus:outline-none"
                />
                {errors.motivation && (
                  <p className="mt-1 text-xs text-rose-400">{errors.motivation}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--sbmc-primary)] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:opacity-90 disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>
                  {submitting ? 'Submitting...' : `Submit ${selectedTrack.title} Application`}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
