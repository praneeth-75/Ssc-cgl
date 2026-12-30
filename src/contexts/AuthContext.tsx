import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import {
  AppConfig,
  checkIsAdmin,
  DeckKey,
  EMPTY_PROGRESS_DECKS,
  ensureOwnerBootstrap,
  ensureUserProfile,
  fetchUserProfile,
  getAppConfig,
  loadUserProgress,
  MemberProfile,
  ProgressDecks,
  saveProgressDeck,
  updateRequestNote,
} from '../services/memberService';

export type SyncStatus = 'idle' | 'saving' | 'saved' | 'error';

const LEGACY_KEYS: Record<DeckKey, string> = {
  main: 'ssc-cgl-maths-mastered-v1',
  vocab: 'ssc-cgl-english-vocab-mastered-v1',
  roots: 'ssc-cgl-root-words-mastered-v1',
  woc: 'ssc-cgl-woc-mastered-v1',
};

const MIGRATION_FLAG_PREFIX = 'praneeth-sheet-migrated-v1-';
const SAVE_DEBOUNCE_MS = 1200;

function readIdArray(storageKey: string): string[] {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((id): id is string => typeof id === 'string');
    }
  } catch {
    // Ignore corrupt localStorage entries
  }
  return [];
}

function writeIdArray(storageKey: string, ids: string[]): void {
  try {
    localStorage.setItem(storageKey, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

function scopedCacheKey(deckKey: DeckKey, uid: string): string {
  return `${LEGACY_KEYS[deckKey]}-${uid}`;
}

interface AuthContextValue {
  authReady: boolean;
  user: User | null;
  profile: MemberProfile | null;
  isAdmin: boolean;
  appConfig: AppConfig;
  progressDecks: ProgressDecks;
  syncStatus: SyncStatus;
  authError: string | null;
  isSigningIn: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  submitRequestNote: (note: string) => Promise<void>;
  updateAppConfigLocal: (next: AppConfig) => void;
  updateDeckProgress: (deckKey: DeckKey, nextIds: string[]) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<MemberProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [appConfig, setAppConfig] = useState<AppConfig>({ requireApproval: true });
  const [progressDecks, setProgressDecks] = useState<ProgressDecks>(EMPTY_PROGRESS_DECKS);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);

  const timersRef = useRef<Partial<Record<DeckKey, number>>>({});
  const lastSavedJsonRef = useRef<Record<DeckKey, string>>({
    main: '[]',
    vocab: '[]',
    roots: '[]',
    woc: '[]',
  });
  const activeUserUidRef = useRef<string | null>(null);

  const clearPendingTimers = useCallback(() => {
    const timers = timersRef.current;
    (Object.keys(timers) as DeckKey[]).forEach((k) => {
      if (timers[k] !== undefined) {
        window.clearTimeout(timers[k]);
        delete timers[k];
      }
    });
  }, []);

  const hydrateMemberSession = useCallback(async (firebaseUser: User) => {
    setAuthError(null);
    activeUserUidRef.current = firebaseUser.uid;

    if (!firebaseUser.emailVerified) {
      setAuthError('Please use a Google account with a verified email address.');
      setProfile(null);
      setIsAdmin(false);
      setProgressDecks(EMPTY_PROGRESS_DECKS);
      return;
    }

    const [adminFlag, cfg] = await Promise.all([
      checkIsAdmin(firebaseUser),
      getAppConfig(),
    ]);

    if (activeUserUidRef.current !== firebaseUser.uid) return;
    setIsAdmin(adminFlag);
    setAppConfig(cfg);

    // Guarantee owner appears in /admins and /appConfig/settings defaults to requireApproval: true
    if (adminFlag) {
      await ensureOwnerBootstrap(firebaseUser);
    }

    const memberProfile = await ensureUserProfile(firebaseUser, adminFlag, cfg);
    if (activeUserUidRef.current !== firebaseUser.uid) return;
    setProfile(memberProfile);

    if (memberProfile.status === 'active' || adminFlag) {
      const cloudDecks = await loadUserProgress(firebaseUser.uid);
      if (activeUserUidRef.current !== firebaseUser.uid) return;

      const migrationKey = `${MIGRATION_FLAG_PREFIX}${firebaseUser.uid}`;
      const hasMigrated = localStorage.getItem(migrationKey) === '1';
      const merged: ProgressDecks = { ...cloudDecks };
      const decksToMigrate: DeckKey[] = [];

      (['main', 'vocab', 'roots', 'woc'] as DeckKey[]).forEach((deckKey) => {
        if (cloudDecks[deckKey].length === 0) {
          const cached = readIdArray(scopedCacheKey(deckKey, firebaseUser.uid));
          if (cached.length > 0) {
            merged[deckKey] = Array.from(new Set(cached));
            decksToMigrate.push(deckKey);
          } else if (!hasMigrated && adminFlag) {
            // Preserve pre-login browser progress strictly for the owner account on first sign-in
            const legacy = readIdArray(LEGACY_KEYS[deckKey]);
            if (legacy.length > 0) {
              merged[deckKey] = Array.from(new Set(legacy));
              decksToMigrate.push(deckKey);
            }
          }
        }
        writeIdArray(scopedCacheKey(deckKey, firebaseUser.uid), merged[deckKey]);
        lastSavedJsonRef.current[deckKey] = JSON.stringify(
          Array.from(new Set(cloudDecks[deckKey])).sort()
        );
      });

      try {
        localStorage.setItem(migrationKey, '1');
      } catch {
        // Ignore storage errors
      }

      setProgressDecks(merged);

      if (decksToMigrate.length > 0) {
        setSyncStatus('saving');
        try {
          await Promise.all(
            decksToMigrate.map(async (deckKey) => {
              await saveProgressDeck(firebaseUser.uid, deckKey, merged[deckKey]);
              lastSavedJsonRef.current[deckKey] = JSON.stringify(
                Array.from(new Set(merged[deckKey])).sort()
              );
            })
          );
          if (activeUserUidRef.current === firebaseUser.uid) {
            setSyncStatus('saved');
          }
        } catch {
          if (activeUserUidRef.current === firebaseUser.uid) {
            setSyncStatus('error');
          }
        }
      } else {
        setSyncStatus('saved');
      }
    } else {
      setProgressDecks(EMPTY_PROGRESS_DECKS);
      setSyncStatus('idle');
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      clearPendingTimers();
      setUser(firebaseUser);

      if (!firebaseUser) {
        activeUserUidRef.current = null;
        setProfile(null);
        setIsAdmin(false);
        setProgressDecks(EMPTY_PROGRESS_DECKS);
        setSyncStatus('idle');
        setAuthReady(true);
        return;
      }

      try {
        await hydrateMemberSession(firebaseUser);
      } catch (err) {
        console.error('Failed to initialize member session:', err);
        setAuthError(
          'Could not load your member profile right now. Please try signing in again.'
        );
      } finally {
        setAuthReady(true);
      }
    });

    return () => {
      clearPendingTimers();
      unsubscribe();
    };
  }, [clearPendingTimers, hydrateMemberSession]);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    setIsSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setAuthError(null);
      } else if (code === 'auth/popup-blocked') {
        setAuthError('Popup was blocked by your browser. Please allow popups for this site and try again.');
      } else {
        setAuthError('Google sign-in failed. Please try again.');
      }
    } finally {
      setIsSigningIn(false);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    clearPendingTimers();
    setAuthError(null);
    await signOut(auth);
  }, [clearPendingTimers]);

  const refreshProfile = useCallback(async () => {
    if (!user) return;
    try {
      const [latest, cfg, adminFlag] = await Promise.all([
        fetchUserProfile(user.uid),
        getAppConfig(),
        checkIsAdmin(user),
      ]);
      setAppConfig(cfg);
      setIsAdmin(adminFlag);
      if (latest) {
        setProfile(latest);
        if (latest.status === 'active' || adminFlag) {
          await hydrateMemberSession(user);
        }
      }
    } catch (err) {
      console.error('Failed to refresh profile:', err);
    }
  }, [hydrateMemberSession, user]);

  const submitRequestNote = useCallback(
    async (note: string) => {
      if (!user) return;
      const saved = await updateRequestNote(user.uid, note);
      setProfile((prev) => (prev ? { ...prev, requestNote: saved } : prev));
    },
    [user]
  );

  const updateAppConfigLocal = useCallback((next: AppConfig) => {
    setAppConfig(next);
  }, []);

  const updateDeckProgress = useCallback(
    (deckKey: DeckKey, nextIds: string[]) => {
      const uid = user?.uid;
      if (!uid) return;
      const deduped = Array.from(new Set(nextIds));
      const sortedJson = JSON.stringify([...deduped].sort());

      setProgressDecks((prev) => ({
        ...prev,
        [deckKey]: deduped,
      }));
      writeIdArray(scopedCacheKey(deckKey, uid), deduped);

      // Update local profile counter immediately for snappy feedback
      setProfile((prev) => {
        if (!prev) return prev;
        if (deckKey === 'main') return { ...prev, totalMastered: deduped.length };
        if (deckKey === 'vocab') return { ...prev, vocabMastered: deduped.length };
        if (deckKey === 'roots') return { ...prev, rootsMastered: deduped.length };
        return { ...prev, wocMastered: deduped.length };
      });

      // Skip no-op Firestore writes
      if (lastSavedJsonRef.current[deckKey] === sortedJson) {
        return;
      }

      if (timersRef.current[deckKey] !== undefined) {
        window.clearTimeout(timersRef.current[deckKey]);
      }

      setSyncStatus('saving');
      timersRef.current[deckKey] = window.setTimeout(async () => {
        if (activeUserUidRef.current !== uid) return;
        try {
          await saveProgressDeck(uid, deckKey, deduped);
          if (activeUserUidRef.current !== uid) return;
          lastSavedJsonRef.current[deckKey] = sortedJson;
          setSyncStatus('saved');
        } catch (err) {
          console.error(`Failed to sync ${deckKey} progress:`, err);
          if (activeUserUidRef.current === uid) {
            setSyncStatus('error');
          }
        }
      }, SAVE_DEBOUNCE_MS);
    },
    [user?.uid]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      authReady,
      user,
      profile,
      isAdmin,
      appConfig,
      progressDecks,
      syncStatus,
      authError,
      isSigningIn,
      signInWithGoogle,
      signOutUser,
      refreshProfile,
      submitRequestNote,
      updateAppConfigLocal,
      updateDeckProgress,
    }),
    [
      authReady,
      user,
      profile,
      isAdmin,
      appConfig,
      progressDecks,
      syncStatus,
      authError,
      isSigningIn,
      signInWithGoogle,
      signOutUser,
      refreshProfile,
      submitRequestNote,
      updateAppConfigLocal,
      updateDeckProgress,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
