import { useEffect } from 'react';
import { Crown, LogIn, ShieldCheck, X } from 'lucide-react';
import { useAuthAndSite } from '../context/AuthAndSiteContext';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onOpenOwnerPanel: () => void;
}

export default function AuthModal({ open, onClose, onOpenOwnerPanel }: AuthModalProps) {
  const {
    user,
    profile,
    isOwner,
    siteConfig,
    authBusy,
    authError,
    clearAuthError,
    signInWithGoogle,
  } = useAuthAndSite();

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleGoogleAuth = async () => {
    const ok = await signInWithGoogle();
    if (ok) {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
    >
      <div className="animate-panel-enter relative w-full max-w-md rounded-2xl border border-rose-800/60 bg-[#170a0e] p-6 shadow-2xl">
        <button
          type="button"
          onClick={() => {
            clearAuthError();
            onClose();
          }}
          aria-label="Close login modal"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-rose-900/60 bg-[#12070a] text-rose-200 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-3">
          <img
            src={siteConfig.brand.logoPath}
            alt={siteConfig.brand.name}
            className="h-11 w-11 rounded-xl border border-rose-500/40 object-cover"
            referrerPolicy="no-referrer"
          />
          <div>
            <h2 id="auth-modal-title" className="font-display text-xl font-extrabold text-white">
              {user ? 'Your Account' : 'Login / Sign Up'}
            </h2>
            <p className="text-xs text-rose-100/70">
              {siteConfig.brand.name} Network Portal
            </p>
          </div>
        </div>

        {user ? (
          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-3 rounded-xl border border-rose-900/60 bg-[#12070a] p-4">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={profile?.displayName || 'Account avatar'}
                  className="h-11 w-11 rounded-full border border-rose-500/40 object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-600/20 text-rose-300 font-bold">
                  {(profile?.displayName || 'U').slice(0, 1).toUpperCase()}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate font-display text-sm font-bold text-white">
                    {profile?.displayName || user.displayName || 'Player'}
                  </span>
                  {isOwner ? (
                    <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/20 border border-amber-400/40 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                      <Crown className="h-3 w-3" aria-hidden="true" />
                      <span>Owner</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-md bg-rose-950/70 border border-rose-800/50 px-2 py-0.5 text-[11px] font-semibold text-rose-200">
                      Member
                    </span>
                  )}
                </div>
                <div className="truncate text-xs text-rose-100/65">{user.email}</div>
              </div>
            </div>

            {isOwner && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenOwnerPanel();
                }}
                className="interactive-btn flex w-full min-h-[44px] items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400"
              >
                <Crown className="h-4 w-4" aria-hidden="true" />
                <span>Open Owner Customization Panel</span>
              </button>
            )}
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            <p className="text-xs leading-relaxed text-rose-100/75">
              Sign in or create your account in one click with Google.
            </p>

            {authError && (
              <div
                role="alert"
                className="rounded-xl border border-rose-500/50 bg-rose-950/40 p-3 text-xs text-rose-200"
              >
                {authError}
              </div>
            )}

            <button
              type="button"
              disabled={authBusy}
              onClick={handleGoogleAuth}
              className="interactive-btn flex w-full min-h-[46px] items-center justify-center gap-2.5 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 shadow-lg hover:bg-rose-50 disabled:opacity-60"
            >
              <LogIn className="h-4 w-4 text-rose-600" aria-hidden="true" />
              <span>{authBusy ? 'Signing in...' : 'Continue with Google (Login / Sign Up)'}</span>
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-rose-200/60">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>Protected by Firebase Authentication &amp; Firestore Security Rules</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
