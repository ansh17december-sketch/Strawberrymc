import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import { DEFAULT_SITE_CONFIG, SiteConfig } from '../data/strawberryData';
import { determineAccountRole, mergeSiteConfig } from '../utils/siteConfigLogic';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
  role: 'owner' | 'member';
}

export interface OwnerClaimInfo {
  ownerUid: string;
  ownerDisplayName: string;
}

interface AuthAndSiteContextValue {
  authReady: boolean;
  configLoaded: boolean;
  user: User | null;
  profile: UserProfile | null;
  ownerClaim: OwnerClaimInfo | null;
  isOwner: boolean;
  justClaimedOwner: boolean;
  dismissOwnerBanner: () => void;
  siteConfig: SiteConfig;
  authBusy: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<boolean>;
  signOutUser: () => Promise<void>;
  saveSiteConfig: (nextConfig: SiteConfig) => Promise<void>;
  resetSiteConfig: () => Promise<void>;
}

const AuthAndSiteContext = createContext<AuthAndSiteContextValue | null>(null);

export function AuthAndSiteProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [configLoaded, setConfigLoaded] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [ownerClaim, setOwnerClaim] = useState<OwnerClaimInfo | null>(null);
  const [justClaimedOwner, setJustClaimedOwner] = useState(false);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() => structuredClone(DEFAULT_SITE_CONFIG));
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const ensureAccountAndOwnerRole = useCallback(async (firebaseUser: User) => {
    const ownerRef = doc(db, 'system', 'owner');
    const userRef = doc(db, 'users', firebaseUser.uid);

    let ownerSnap;
    try {
      ownerSnap = await getDoc(ownerRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, 'system/owner');
    }

    const safeName = (firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Player').slice(0, 80);
    const safeEmail = (firebaseUser.email || '').slice(0, 160);
    const safePhoto = (firebaseUser.photoURL || '').slice(0, 500);

    if (!ownerSnap.exists()) {
      // First authenticated account claims Owner atomically
      try {
        const batch = writeBatch(db);
        batch.set(ownerRef, {
          ownerUid: firebaseUser.uid,
          ownerDisplayName: safeName,
          claimedAt: serverTimestamp(),
        });
        batch.set(userRef, {
          uid: firebaseUser.uid,
          displayName: safeName,
          email: safeEmail,
          photoURL: safePhoto,
          role: 'owner',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        await batch.commit();
        setOwnerClaim({ ownerUid: firebaseUser.uid, ownerDisplayName: safeName });
        setProfile({
          uid: firebaseUser.uid,
          displayName: safeName,
          email: safeEmail,
          photoURL: safePhoto,
          role: 'owner',
        });
        setJustClaimedOwner(true);
        return;
      } catch (batchErr) {
        // Re-check in case another user claimed ownership concurrently
        const retryOwnerSnap = await getDoc(ownerRef);
        if (!retryOwnerSnap.exists()) {
          handleFirestoreError(batchErr, OperationType.WRITE, 'system/owner');
        }
        ownerSnap = retryOwnerSnap;
      }
    }

    const ownerData = ownerSnap.data() as OwnerClaimInfo;
    setOwnerClaim({
      ownerUid: ownerData.ownerUid,
      ownerDisplayName: ownerData.ownerDisplayName || 'Owner',
    });

    const role = determineAccountRole({
      ownerExists: true,
      ownerUid: ownerData.ownerUid,
      currentUid: firebaseUser.uid,
    });

    let userSnap;
    try {
      userSnap = await getDoc(userRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `users/${firebaseUser.uid}`);
    }

    if (!userSnap.exists()) {
      try {
        await setDoc(userRef, {
          uid: firebaseUser.uid,
          displayName: safeName,
          email: safeEmail,
          photoURL: safePhoto,
          role,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `users/${firebaseUser.uid}`);
      }
      setProfile({
        uid: firebaseUser.uid,
        displayName: safeName,
        email: safeEmail,
        photoURL: safePhoto,
        role,
      });
    } else {
      const existingData = userSnap.data() as Partial<UserProfile>;
      setProfile({
        uid: firebaseUser.uid,
        displayName: existingData.displayName || safeName,
        email: existingData.email || safeEmail,
        photoURL: existingData.photoURL || safePhoto,
        role: existingData.role === 'owner' || role === 'owner' ? 'owner' : 'member',
      });
    }
  }, []);

  // Subscribe to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setProfile(null);
        setOwnerClaim(null);
        setJustClaimedOwner(false);
        setAuthReady(true);
        return;
      }

      try {
        await ensureAccountAndOwnerRole(nextUser);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to load account profile.';
        setAuthError(msg);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, [ensureAccountAndOwnerRole]);

  // Load public siteConfig once auth is ready
  useEffect(() => {
    if (!authReady) return;
    let cancelled = false;

    const loadPublicConfig = async () => {
      try {
        const snap = await getDoc(doc(db, 'siteConfig', 'main'));
        if (!cancelled && snap.exists()) {
          setSiteConfig(mergeSiteConfig(snap.data() as Partial<SiteConfig>));
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, 'siteConfig/main');
      } finally {
        if (!cancelled) {
          setConfigLoaded(true);
        }
      }
    };

    void loadPublicConfig();

    return () => {
      cancelled = true;
    };
  }, [authReady]);

  // Attach live onSnapshot for siteConfig only when authReady && user is authenticated
  useEffect(() => {
    if (!authReady || !user) return;
    const configRef = doc(db, 'siteConfig', 'main');
    const unsubscribe = onSnapshot(
      configRef,
      (snap) => {
        if (snap.exists()) {
          setSiteConfig(mergeSiteConfig(snap.data() as Partial<SiteConfig>));
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'siteConfig/main');
      }
    );

    return () => unsubscribe();
  }, [authReady, user]);

  const signInWithGoogle = useCallback(async (): Promise<boolean> => {
    setAuthError(null);
    setAuthBusy(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      await ensureAccountAndOwnerRole(cred.user);
      return true;
    } catch (error: unknown) {
      const code = (error as { code?: string })?.code;
      if (code === 'auth/popup-closed-by-user') {
        setAuthError('Sign-in popup was closed before completing.');
      } else if (code === 'auth/popup-blocked') {
        setAuthError('Your browser blocked the Google sign-in popup. Please allow popups and try again.');
      } else {
        setAuthError(
          error instanceof Error ? error.message : 'Sign-in failed. Please try again.'
        );
      }
      return false;
    } finally {
      setAuthBusy(false);
    }
  }, [ensureAccountAndOwnerRole]);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  const isOwner = Boolean(
    user &&
      (profile?.role === 'owner' ||
        (ownerClaim && ownerClaim.ownerUid === user.uid))
  );

  const saveSiteConfig = useCallback(
    async (nextConfig: SiteConfig) => {
      if (!user || !isOwner) {
        throw new Error('Only the Network Owner can update website settings.');
      }
      const sanitized = mergeSiteConfig(nextConfig);
      try {
        await setDoc(doc(db, 'siteConfig', 'main'), {
          ...sanitized,
          updatedAt: serverTimestamp(),
          updatedBy: user.uid,
        });
        setSiteConfig(sanitized);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'siteConfig/main');
      }
    },
    [user, isOwner]
  );

  const resetSiteConfig = useCallback(async () => {
    await saveSiteConfig(structuredClone(DEFAULT_SITE_CONFIG));
  }, [saveSiteConfig]);

  return (
    <AuthAndSiteContext.Provider
      value={{
        authReady,
        configLoaded,
        user,
        profile,
        ownerClaim,
        isOwner,
        justClaimedOwner,
        dismissOwnerBanner: () => setJustClaimedOwner(false),
        siteConfig,
        authBusy,
        authError,
        clearAuthError: () => setAuthError(null),
        signInWithGoogle,
        signOutUser,
        saveSiteConfig,
        resetSiteConfig,
      }}
    >
      {children}
    </AuthAndSiteContext.Provider>
  );
}

export function useAuthAndSite(): AuthAndSiteContextValue {
  const ctx = useContext(AuthAndSiteContext);
  if (!ctx) {
    throw new Error('useAuthAndSite must be used inside AuthAndSiteProvider');
  }
  return ctx;
}
