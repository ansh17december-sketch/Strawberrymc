import { useEffect, useState } from 'react';
import {
  Check,
  Plus,
  RefreshCw,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../../firebase';
import {
  ApplicationTrack,
  RuleEntry,
  SiteConfig,
  StaffGroup,
  StaffMember,
  VotePortal,
} from '../../data/strawberryData';
import MinecraftAvatar from '../MinecraftAvatar';

interface SectionEditorProps {
  draft: SiteConfig;
  setDraft: React.Dispatch<React.SetStateAction<SiteConfig>>;
}

interface FirestoreApplicationDoc {
  id: string;
  applicantUid: string;
  trackId: string;
  trackTitle: string;
  username: string;
  discordTag: string;
  age: string;
  portfolioOrChannel: string;
  motivation: string;
  status: 'PENDING' | 'APPROVED' | 'DECLINED';
}

const inputCls =
  'mt-1 w-full rounded-lg border border-rose-900/70 bg-[#12070a] px-3 py-2 text-sm text-white placeholder:text-rose-200/35 focus:border-rose-400 focus:outline-none';
const labelCls = 'block text-xs font-semibold text-rose-100/80';

export function RulesEditor({ draft, setDraft }: SectionEditorProps) {
  const updateRule = (
    bucket: 'minecraftRules' | 'discordRules',
    index: number,
    patch: Partial<RuleEntry>
  ) => {
    setDraft((prev) => {
      const list = [...prev.rules[bucket]];
      list[index] = { ...list[index], ...patch };
      return { ...prev, rules: { ...prev.rules, [bucket]: list } };
    });
  };

  const addRule = (bucket: 'minecraftRules' | 'discordRules') => {
    setDraft((prev) => {
      const list = prev.rules[bucket];
      if (list.length >= 30) return prev;
      const nextNum = String(list.length + 1).padStart(2, '0');
      return {
        ...prev,
        rules: {
          ...prev.rules,
          [bucket]: [
            ...list,
            {
              number: nextNum,
              title: 'New Rule',
              summary: 'Describe this guideline clearly for players.',
              severity: 'Warning – Mute',
            },
          ],
        },
      };
    });
  };

  const removeRule = (bucket: 'minecraftRules' | 'discordRules', index: number) => {
    setDraft((prev) => ({
      ...prev,
      rules: {
        ...prev.rules,
        [bucket]: prev.rules[bucket].filter((_, i) => i !== index),
      },
    }));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Rules Page Title</label>
          <input
            type="text"
            value={draft.rules.pageTitle}
            onChange={(e) =>
              setDraft((p) => ({ ...p, rules: { ...p.rules, pageTitle: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Rules Page Subtitle</label>
          <input
            type="text"
            value={draft.rules.pageSubtitle}
            onChange={(e) =>
              setDraft((p) => ({ ...p, rules: { ...p.rules, pageSubtitle: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Overview Heading</label>
          <input
            type="text"
            value={draft.rules.overviewTitle}
            onChange={(e) =>
              setDraft((p) => ({ ...p, rules: { ...p.rules, overviewTitle: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Last Updated Label</label>
          <input
            type="text"
            value={draft.rules.lastUpdated}
            onChange={(e) =>
              setDraft((p) => ({ ...p, rules: { ...p.rules, lastUpdated: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Overview Intro Paragraph</label>
          <textarea
            rows={2}
            value={draft.rules.intro}
            onChange={(e) =>
              setDraft((p) => ({ ...p, rules: { ...p.rules, intro: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Overview Disclaimer Paragraph</label>
          <textarea
            rows={2}
            value={draft.rules.disclaimer}
            onChange={(e) =>
              setDraft((p) => ({ ...p, rules: { ...p.rules, disclaimer: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Sign-Off Message</label>
          <input
            type="text"
            value={draft.rules.signOff}
            onChange={(e) =>
              setDraft((p) => ({ ...p, rules: { ...p.rules, signOff: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Team Signature</label>
          <input
            type="text"
            value={draft.rules.teamName}
            onChange={(e) =>
              setDraft((p) => ({ ...p, rules: { ...p.rules, teamName: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Support Discord Button Text</label>
          <input
            type="text"
            value={draft.rules.supportButtonText}
            onChange={(e) =>
              setDraft((p) => ({
                ...p,
                rules: { ...p.rules, supportButtonText: e.target.value },
              }))
            }
            className={inputCls}
          />
        </div>
      </div>

      {(['minecraftRules', 'discordRules'] as const).map((bucket) => (
        <div key={bucket} className="space-y-3 border-t border-rose-950/80 pt-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-white">
              {bucket === 'minecraftRules' ? 'Minecraft Server Rules' : 'Discord Server Rules'} (
              {draft.rules[bucket].length})
            </h3>
            <button
              type="button"
              onClick={() => addRule(bucket)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Rule</span>
            </button>
          </div>

          <div className="space-y-3">
            {draft.rules[bucket].map((rule, idx) => (
              <div
                key={`${bucket}-${idx}`}
                className="rounded-xl border border-rose-900/60 bg-[#12070a] p-4 space-y-3"
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                  <div className="sm:col-span-2">
                    <label className={labelCls}>No.</label>
                    <input
                      type="text"
                      value={rule.number}
                      onChange={(e) => updateRule(bucket, idx, { number: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <label className={labelCls}>Title</label>
                    <input
                      type="text"
                      value={rule.title}
                      onChange={(e) => updateRule(bucket, idx, { title: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className={labelCls}>Penalty / Severity</label>
                    <input
                      type="text"
                      value={rule.severity}
                      onChange={(e) => updateRule(bucket, idx, { severity: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div className="flex items-end sm:col-span-1">
                    <button
                      type="button"
                      onClick={() => removeRule(bucket, idx)}
                      aria-label={`Delete rule ${rule.title}`}
                      className="flex h-9 w-full items-center justify-center rounded-lg border border-rose-800/70 bg-rose-950/40 text-rose-300 hover:bg-rose-600 hover:text-white"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Description</label>
                  <textarea
                    rows={2}
                    value={rule.summary}
                    onChange={(e) => updateRule(bucket, idx, { summary: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function VoteEditor({ draft, setDraft }: SectionEditorProps) {
  const updatePortal = (idx: number, patch: Partial<VotePortal>) => {
    setDraft((prev) => {
      const portals = [...prev.vote.portals];
      portals[idx] = { ...portals[idx], ...patch };
      return { ...prev, vote: { ...prev.vote, portals } };
    });
  };

  const addPortal = () => {
    setDraft((prev) => {
      const list = prev.vote.portals;
      if (list.length >= 12) return prev;
      const nextId = list.reduce((max, p) => Math.max(max, p.id), 0) + 1;
      return {
        ...prev,
        vote: {
          ...prev.vote,
          portals: [
            ...list,
            {
              id: nextId,
              label: `VOTE #${nextId}`,
              siteName: 'NewVoteSite.org',
              reward: '1x Holiday Vote Key + $250',
              cooldown: '24 Hours',
              url: `#vote-portal-${nextId}`,
            },
          ],
        },
      };
    });
  };

  const removePortal = (idx: number) => {
    setDraft((prev) => ({
      ...prev,
      vote: {
        ...prev.vote,
        portals: prev.vote.portals.filter((_, i) => i !== idx),
      },
    }));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Vote Page Title</label>
          <input
            type="text"
            value={draft.vote.pageTitle}
            onChange={(e) =>
              setDraft((p) => ({ ...p, vote: { ...p.vote, pageTitle: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Vote Page Subtitle</label>
          <input
            type="text"
            value={draft.vote.pageSubtitle}
            onChange={(e) =>
              setDraft((p) => ({ ...p, vote: { ...p.vote, pageSubtitle: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Reward Banner Title</label>
          <input
            type="text"
            value={draft.vote.bannerTitle}
            onChange={(e) =>
              setDraft((p) => ({ ...p, vote: { ...p.vote, bannerTitle: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Reward Banner Description</label>
          <input
            type="text"
            value={draft.vote.bannerDescription}
            onChange={(e) =>
              setDraft((p) => ({ ...p, vote: { ...p.vote, bannerDescription: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>4+ Votes Milestone Label</label>
          <input
            type="text"
            value={draft.vote.milestone4Label}
            onChange={(e) =>
              setDraft((p) => ({ ...p, vote: { ...p.vote, milestone4Label: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>6/6 Votes Milestone Label</label>
          <input
            type="text"
            value={draft.vote.milestone6Label}
            onChange={(e) =>
              setDraft((p) => ({ ...p, vote: { ...p.vote, milestone6Label: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
      </div>

      <div className="space-y-3 border-t border-rose-950/80 pt-5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-white">
            Vote Portals ({draft.vote.portals.length})
          </h3>
          <button
            type="button"
            onClick={addPortal}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add Portal</span>
          </button>
        </div>

        <div className="space-y-3">
          {draft.vote.portals.map((portal, idx) => (
            <div
              key={`portal-${portal.id}-${idx}`}
              className="grid grid-cols-1 gap-3 rounded-xl border border-rose-900/60 bg-[#12070a] p-4 sm:grid-cols-12"
            >
              <div className="sm:col-span-2">
                <label className={labelCls}>Label</label>
                <input
                  type="text"
                  value={portal.label}
                  onChange={(e) => updatePortal(idx, { label: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-3">
                <label className={labelCls}>Site Name</label>
                <input
                  type="text"
                  value={portal.siteName}
                  onChange={(e) => updatePortal(idx, { siteName: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-3">
                <label className={labelCls}>Reward Text</label>
                <input
                  type="text"
                  value={portal.reward}
                  onChange={(e) => updatePortal(idx, { reward: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-3">
                <label className={labelCls}>Vote URL</label>
                <input
                  type="text"
                  value={portal.url}
                  onChange={(e) => updatePortal(idx, { url: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div className="flex items-end sm:col-span-1">
                <button
                  type="button"
                  onClick={() => removePortal(idx)}
                  aria-label={`Remove ${portal.siteName}`}
                  className="flex h-9 w-full items-center justify-center rounded-lg border border-rose-800/70 bg-rose-950/40 text-rose-300 hover:bg-rose-600 hover:text-white"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function StaffEditor({ draft, setDraft }: SectionEditorProps) {
  const updateGroup = (gIdx: number, patch: Partial<StaffGroup>) => {
    setDraft((prev) => {
      const groups = [...prev.staff.groups];
      groups[gIdx] = { ...groups[gIdx], ...patch };
      return { ...prev, staff: { ...prev.staff, groups } };
    });
  };

  const addGroup = () => {
    setDraft((prev) => {
      if (prev.staff.groups.length >= 12) return prev;
      return {
        ...prev,
        staff: {
          ...prev.staff,
          groups: [
            ...prev.staff.groups,
            { rank: 'New Rank', rankColor: '#38bdf8', members: [] },
          ],
        },
      };
    });
  };

  const removeGroup = (gIdx: number) => {
    setDraft((prev) => ({
      ...prev,
      staff: {
        ...prev.staff,
        groups: prev.staff.groups.filter((_, i) => i !== gIdx),
      },
    }));
  };

  const addMember = (gIdx: number) => {
    setDraft((prev) => {
      const groups = [...prev.staff.groups];
      const members = groups[gIdx].members;
      if (members.length >= 20) return prev;
      groups[gIdx] = {
        ...groups[gIdx],
        members: [
          ...members,
          {
            username: 'NewStaff',
            role: groups[gIdx].rank,
            specialty: 'Community Support',
            hairColor: '#7f1d1d',
            skinColor: '#f5d0c5',
            eyeColor: '#0f172a',
            accentColor: '#e11d48',
          },
        ],
      };
      return { ...prev, staff: { ...prev.staff, groups } };
    });
  };

  const updateMember = (gIdx: number, mIdx: number, patch: Partial<StaffMember>) => {
    setDraft((prev) => {
      const groups = [...prev.staff.groups];
      const members = [...groups[gIdx].members];
      members[mIdx] = { ...members[mIdx], ...patch };
      groups[gIdx] = { ...groups[gIdx], members };
      return { ...prev, staff: { ...prev.staff, groups } };
    });
  };

  const removeMember = (gIdx: number, mIdx: number) => {
    setDraft((prev) => {
      const groups = [...prev.staff.groups];
      groups[gIdx] = {
        ...groups[gIdx],
        members: groups[gIdx].members.filter((_, i) => i !== mIdx),
      };
      return { ...prev, staff: { ...prev.staff, groups } };
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Staff Page Title</label>
          <input
            type="text"
            value={draft.staff.pageTitle}
            onChange={(e) =>
              setDraft((p) => ({ ...p, staff: { ...p.staff, pageTitle: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Staff Page Subtitle</label>
          <input
            type="text"
            value={draft.staff.pageSubtitle}
            onChange={(e) =>
              setDraft((p) => ({ ...p, staff: { ...p.staff, pageSubtitle: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-rose-950/80 pt-5">
        <h3 className="font-display text-base font-bold text-white">
          Staff Rank Groups ({draft.staff.groups.length})
        </h3>
        <button
          type="button"
          onClick={addGroup}
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Add Rank Group</span>
        </button>
      </div>

      <div className="space-y-5">
        {draft.staff.groups.map((group, gIdx) => (
          <div
            key={`group-${gIdx}`}
            className="rounded-xl border border-rose-900/60 bg-[#12070a] p-4 space-y-4"
          >
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-rose-950/70 pb-3">
              <div className="flex flex-1 flex-wrap items-end gap-3">
                <div className="min-w-[180px] flex-1">
                  <label className={labelCls}>Rank Name</label>
                  <input
                    type="text"
                    value={group.rank}
                    onChange={(e) => updateGroup(gIdx, { rank: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Rank Color</label>
                  <input
                    type="color"
                    value={group.rankColor}
                    onChange={(e) => updateGroup(gIdx, { rankColor: e.target.value })}
                    className="mt-1 h-9 w-16 cursor-pointer rounded-lg border border-rose-900/70 bg-[#1b0b10] p-1"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => addMember(gIdx)}
                  className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-2 text-xs font-semibold text-white hover:bg-rose-500"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Member</span>
                </button>
                <button
                  type="button"
                  onClick={() => removeGroup(gIdx)}
                  aria-label={`Delete rank group ${group.rank}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-rose-800/70 bg-rose-950/40 text-rose-300 hover:bg-rose-600 hover:text-white"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {group.members.map((member, mIdx) => (
                <div
                  key={`member-${gIdx}-${mIdx}`}
                  className="flex flex-col gap-3 rounded-lg border border-rose-950 bg-[#170a0e] p-3 lg:flex-row lg:items-center"
                >
                  <MinecraftAvatar
                    username={member.username}
                    hairColor={member.hairColor}
                    skinColor={member.skinColor}
                    eyeColor={member.eyeColor}
                    accentColor={member.accentColor}
                    size={44}
                  />
                  <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-3">
                    <input
                      type="text"
                      value={member.username}
                      onChange={(e) => updateMember(gIdx, mIdx, { username: e.target.value })}
                      placeholder="Username"
                      className="rounded-lg border border-rose-900/70 bg-[#12070a] px-2.5 py-1.5 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={member.role}
                      onChange={(e) => updateMember(gIdx, mIdx, { role: e.target.value })}
                      placeholder="Role"
                      className="rounded-lg border border-rose-900/70 bg-[#12070a] px-2.5 py-1.5 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={member.specialty}
                      onChange={(e) => updateMember(gIdx, mIdx, { specialty: e.target.value })}
                      placeholder="Specialty"
                      className="rounded-lg border border-rose-900/70 bg-[#12070a] px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="color"
                      title="Hair Color"
                      value={member.hairColor}
                      onChange={(e) => updateMember(gIdx, mIdx, { hairColor: e.target.value })}
                      className="h-8 w-8 cursor-pointer rounded border border-rose-900/70 bg-[#12070a] p-0.5"
                    />
                    <input
                      type="color"
                      title="Hat Accent Color"
                      value={member.accentColor}
                      onChange={(e) => updateMember(gIdx, mIdx, { accentColor: e.target.value })}
                      className="h-8 w-8 cursor-pointer rounded border border-rose-900/70 bg-[#12070a] p-0.5"
                    />
                    <button
                      type="button"
                      onClick={() => removeMember(gIdx, mIdx)}
                      aria-label={`Remove ${member.username}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-rose-800/70 bg-rose-950/40 text-rose-300 hover:bg-rose-600 hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ApplyAndInboxEditor({ draft, setDraft }: SectionEditorProps) {
  const [apps, setApps] = useState<FirestoreApplicationDoc[]>([]);
  const [loadingApps, setLoadingApps] = useState(false);

  const loadApplications = async () => {
    setLoadingApps(true);
    try {
      const q = query(collection(db, 'applications'), orderBy('createdAt', 'desc'), limit(50));
      const snap = await getDocs(q);
      setApps(snap.docs.map((d) => d.data() as FirestoreApplicationDoc));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'applications');
    } finally {
      setLoadingApps(false);
    }
  };

  useEffect(() => {
    void loadApplications();
  }, []);

  const handleStatusChange = async (appId: string, nextStatus: 'APPROVED' | 'DECLINED') => {
    try {
      await updateDoc(doc(db, 'applications', appId), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      setApps((prev) =>
        prev.map((a) => (a.id === appId ? { ...a, status: nextStatus } : a))
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `applications/${appId}`);
    }
  };

  const handleDeleteApp = async (appId: string) => {
    try {
      await deleteDoc(doc(db, 'applications', appId));
      setApps((prev) => prev.filter((a) => a.id !== appId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `applications/${appId}`);
    }
  };

  const updateTrack = (idx: number, patch: Partial<ApplicationTrack>) => {
    setDraft((prev) => {
      const tracks = [...prev.apply.tracks];
      tracks[idx] = { ...tracks[idx], ...patch };
      return { ...prev, apply: { ...prev.apply, tracks } };
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Recruitment Hub Title</label>
          <input
            type="text"
            value={draft.apply.hubTitle}
            onChange={(e) =>
              setDraft((p) => ({ ...p, apply: { ...p.apply, hubTitle: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Closed Track Notice</label>
          <input
            type="text"
            value={draft.apply.closedMessage}
            onChange={(e) =>
              setDraft((p) => ({ ...p, apply: { ...p.apply, closedMessage: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Recruitment Hub Description</label>
          <textarea
            rows={2}
            value={draft.apply.hubDescription}
            onChange={(e) =>
              setDraft((p) => ({ ...p, apply: { ...p.apply, hubDescription: e.target.value } }))
            }
            className={inputCls}
          />
        </div>
      </div>

      <div className="space-y-4 border-t border-rose-950/80 pt-5">
        <h3 className="font-display text-base font-bold text-white">Application Tracks</h3>
        {draft.apply.tracks.map((track, idx) => (
          <div
            key={track.id}
            className="rounded-xl border border-rose-900/60 bg-[#12070a] p-4 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <input
                type="text"
                value={track.title}
                onChange={(e) => updateTrack(idx, { title: e.target.value })}
                className="rounded-lg border border-rose-900/70 bg-[#170a0e] px-3 py-1.5 text-sm font-bold text-white"
              />
              <button
                type="button"
                onClick={() =>
                  updateTrack(idx, { status: track.status === 'OPEN' ? 'CLOSED' : 'OPEN' })
                }
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-bold ${
                  track.status === 'OPEN'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-rose-900/60 text-rose-200'
                }`}
              >
                Status: {track.status}
              </button>
            </div>
            <div>
              <label className={labelCls}>Summary</label>
              <textarea
                rows={2}
                value={track.summary}
                onChange={(e) => updateTrack(idx, { summary: e.target.value })}
                className={inputCls}
              />
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div>
                <label className={labelCls}>Requirements (one per line)</label>
                <textarea
                  rows={3}
                  value={track.requirements.join('\n')}
                  onChange={(e) =>
                    updateTrack(idx, {
                      requirements: e.target.value
                        .split('\n')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Rank &amp; Trial Info (one per line)</label>
                <textarea
                  rows={3}
                  value={track.eligibility.join('\n')}
                  onChange={(e) =>
                    updateTrack(idx, {
                      eligibility: e.target.value
                        .split('\n')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className={inputCls}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Incoming Player Applications Inbox */}
      <div className="space-y-3 border-t border-rose-950/80 pt-5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-white">
            Player Applications Inbox ({apps.length})
          </h3>
          <button
            type="button"
            onClick={() => void loadApplications()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-800/60 bg-[#12070a] px-3 py-1.5 text-xs font-semibold text-rose-100 hover:text-white"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loadingApps ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>

        {apps.length === 0 ? (
          <div className="rounded-xl border border-rose-950/80 bg-[#12070a] p-4 text-xs text-rose-100/65">
            No signed-in applications submitted yet.
          </div>
        ) : (
          <div className="space-y-3">
            {apps.map((app) => (
              <div
                key={app.id}
                className="rounded-xl border border-rose-900/60 bg-[#12070a] p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-display text-sm font-bold text-white">
                    {app.username} · {app.trackTitle}{' '}
                    <span className="font-mono text-xs text-rose-200/70">
                      (Discord: {app.discordTag}, Age: {app.age})
                    </span>
                  </div>
                  <span
                    className={`font-mono text-xs font-bold ${
                      app.status === 'APPROVED'
                        ? 'text-emerald-300'
                        : app.status === 'DECLINED'
                        ? 'text-rose-400'
                        : 'text-amber-300'
                    }`}
                  >
                    {app.status}
                  </span>
                </div>
                <p className="text-xs text-rose-100/75">{app.motivation}</p>
                {app.portfolioOrChannel && (
                  <div className="text-xs text-sky-300 break-all">{app.portfolioOrChannel}</div>
                )}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => void handleStatusChange(app.id, 'APPROVED')}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Approve</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleStatusChange(app.id, 'DECLINED')}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-700/70 bg-rose-950/50 px-3 py-1.5 text-xs font-semibold text-rose-200 hover:bg-rose-600 hover:text-white"
                  >
                    <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Decline</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDeleteApp(app.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-900/70 bg-[#170a0e] px-2.5 py-1.5 text-xs text-rose-300 hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
