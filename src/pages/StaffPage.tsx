import MinecraftAvatar from '../components/MinecraftAvatar';
import { useAuthAndSite } from '../context/AuthAndSiteContext';

export default function StaffPage() {
  const { siteConfig } = useAuthAndSite();
  const { staff } = siteConfig;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="rounded-2xl border border-rose-900/60 bg-[var(--sbmc-surface)] p-6 sm:p-8 space-y-8">
        <div className="border-b border-rose-950/80 pb-6">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white">
            {staff.pageTitle}
          </h1>
          <p className="mt-1 text-sm text-rose-100/75">{staff.pageSubtitle}</p>
        </div>

        <div className="space-y-8">
          {staff.groups.map((group, gIdx) => (
            <section key={`${group.rank}-${gIdx}`} aria-label={group.rank} className="space-y-3">
              <div className="flex items-center justify-between border-b border-rose-950/70 pb-2">
                <h2
                  style={{ color: group.rankColor }}
                  className="font-display text-lg font-bold tracking-tight"
                >
                  {group.rank}
                </h2>
                <span className="font-mono text-xs text-rose-200/60 tabular-nums">
                  {group.members.length} {group.members.length === 1 ? 'member' : 'members'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.members.map((member, mIdx) => (
                  <article
                    key={`${member.username}-${mIdx}`}
                    className="flex items-center gap-3.5 rounded-xl border border-rose-950/80 bg-[#12070a] p-4"
                  >
                    <MinecraftAvatar
                      username={member.username}
                      hairColor={member.hairColor}
                      skinColor={member.skinColor}
                      eyeColor={member.eyeColor}
                      accentColor={member.accentColor}
                      size={52}
                    />
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-base font-bold text-white">
                        {member.username}
                      </h3>
                      <div className="text-xs font-semibold text-rose-200/80">{member.role}</div>
                      <div className="mt-0.5 truncate text-xs text-rose-100/60">
                        {member.specialty}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
