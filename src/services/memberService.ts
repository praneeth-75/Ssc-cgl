import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  handleFirestoreError,
  OperationType,
} from '../firebase';

export type MemberStatus = 'active' | 'pending' | 'blocked';
export type DeckKey = 'main' | 'vocab' | 'roots' | 'woc';

export interface AppConfig {
  requireApproval: boolean;
  updatedAt?: Timestamp | null;
  updatedBy?: string;
}

export interface MemberProfile {
  uid: string;
  displayName: string;
  photoURL: string;
  status: MemberStatus;
  requestNote?: string;
  totalMastered: number;
  vocabMastered: number;
  rootsMastered: number;
  wocMastered: number;
  createdAt?: Timestamp | null;
  lastSeenAt?: Timestamp | null;
}

export interface AdminMemberView extends MemberProfile {
  email: string;
  isAdmin: boolean;
  isBootstrappedAdmin: boolean;
}

export type ProgressDecks = Record<DeckKey, string[]>;

export const EMPTY_PROGRESS_DECKS: ProgressDecks = {
  main: [],
  vocab: [],
  roots: [],
  woc: [],
};

const MAX_ITEM_IDS = 2500;
const DECK_KEYS: DeckKey[] = ['main', 'vocab', 'roots', 'woc'];

function sanitizeDisplayName(user: User): string {
  const raw = (user.displayName || user.email?.split('@')[0] || 'Member').trim();
  const safe = raw.slice(0, 100);
  return safe.length > 0 ? safe : 'Member';
}

function sanitizePhotoURL(user: User): string {
  return (user.photoURL || '').slice(0, 512);
}

export function isBootstrappedAdminEmail(email?: string | null): boolean {
  return typeof email === 'string' && email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL;
}

export async function checkIsAdmin(user: User): Promise<boolean> {
  if (!user.emailVerified) return false;
  if (isBootstrappedAdminEmail(user.email)) return true;
  const path = `admins/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch (error) {
    // Non-admins are allowed to get their own missing /admins/{uid} doc per rules;
    // still log/surface unexpected failures.
    console.warn(`Admin lookup skipped for ${path}:`, error);
    return false;
  }
}

export async function getAppConfig(): Promise<AppConfig> {
  const path = 'appConfig/settings';
  try {
    const snap = await getDoc(doc(db, 'appConfig', 'settings'));
    if (!snap.exists()) {
      // Fail-closed: new users ask permission until admin explicitly opens sign-in.
      return { requireApproval: true };
    }
    const data = snap.data();
    return {
      requireApproval: data.requireApproval !== false,
      updatedAt: (data.updatedAt as Timestamp | undefined) ?? null,
      updatedBy: typeof data.updatedBy === 'string' ? data.updatedBy : undefined,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function ensureOwnerBootstrap(user: User): Promise<void> {
  if (!isBootstrappedAdminEmail(user.email) || !user.emailVerified) return;

  // Ensure /appConfig/settings is explicitly saved with requireApproval: true if missing
  try {
    const cfgRef = doc(db, 'appConfig', 'settings');
    const cfgSnap = await getDoc(cfgRef);
    if (!cfgSnap.exists()) {
      await setDoc(cfgRef, {
        requireApproval: true,
        updatedAt: serverTimestamp(),
        updatedBy: user.uid,
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'appConfig/settings');
  }

  // Ensure owner also appears in /admins/{uid} collection
  try {
    const adminRef = doc(db, 'admins', user.uid);
    const adminSnap = await getDoc(adminRef);
    if (!adminSnap.exists() && user.email) {
      await setDoc(adminRef, {
        uid: user.uid,
        email: user.email.slice(0, 254),
        addedBy: user.uid,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `admins/${user.uid}`);
  }
}

export async function updateRequestNote(uid: string, note: string): Promise<string> {
  const clean = note.trim().slice(0, 240);
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      requestNote: clean,
      lastSeenAt: serverTimestamp(),
    });
    return clean;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateAppConfig(
  requireApproval: boolean,
  adminUid: string
): Promise<AppConfig> {
  const path = 'appConfig/settings';
  try {
    const ref = doc(db, 'appConfig', 'settings');
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await updateDoc(ref, {
        requireApproval,
        updatedAt: serverTimestamp(),
        updatedBy: adminUid,
      });
    } else {
      await setDoc(ref, {
        requireApproval,
        updatedAt: serverTimestamp(),
        updatedBy: adminUid,
      });
    }
    return { requireApproval, updatedBy: adminUid };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function ensureUserProfile(
  user: User,
  isAdminUser: boolean,
  appConfig: AppConfig
): Promise<MemberProfile> {
  const userPath = `users/${user.uid}`;
  const privatePath = `users/${user.uid}/private/info`;
  const userRef = doc(db, 'users', user.uid);
  const privateRef = doc(db, 'users', user.uid, 'private', 'info');

  const displayName = sanitizeDisplayName(user);
  const photoURL = sanitizePhotoURL(user);

  let profile: MemberProfile;
  try {
    const snap = await getDoc(userRef);
    if (!snap.exists()) {
      const initialStatus: MemberStatus =
        isAdminUser || !appConfig.requireApproval ? 'active' : 'pending';
      const payload = {
        uid: user.uid,
        displayName,
        photoURL,
        status: initialStatus,
        totalMastered: 0,
        vocabMastered: 0,
        rootsMastered: 0,
        wocMastered: 0,
        createdAt: serverTimestamp(),
        lastSeenAt: serverTimestamp(),
      };
      await setDoc(userRef, payload);
      profile = {
        uid: user.uid,
        displayName,
        photoURL,
        status: initialStatus,
        totalMastered: 0,
        vocabMastered: 0,
        rootsMastered: 0,
        wocMastered: 0,
      };
    } else {
      const data = snap.data();
      const status = (data.status as MemberStatus) || 'pending';
      // Rules allow owners to update only when existing status == 'active',
      // and admins anytime. Never overwrite a pending/blocked member status.
      if (status === 'active' || isAdminUser) {
        const nextStatus: MemberStatus =
          isAdminUser && status !== 'active' ? 'active' : status;
        const updates: Record<string, unknown> = {
          displayName,
          photoURL,
          lastSeenAt: serverTimestamp(),
        };
        if (nextStatus !== status) {
          updates.status = nextStatus;
        }
        await updateDoc(userRef, updates);
        profile = {
          uid: user.uid,
          displayName,
          photoURL,
          status: nextStatus,
          totalMastered: typeof data.totalMastered === 'number' ? data.totalMastered : 0,
          vocabMastered: typeof data.vocabMastered === 'number' ? data.vocabMastered : 0,
          rootsMastered: typeof data.rootsMastered === 'number' ? data.rootsMastered : 0,
          wocMastered: typeof data.wocMastered === 'number' ? data.wocMastered : 0,
          createdAt: (data.createdAt as Timestamp | undefined) ?? null,
          lastSeenAt: (data.lastSeenAt as Timestamp | undefined) ?? null,
        };
      } else {
        profile = {
          uid: user.uid,
          displayName: typeof data.displayName === 'string' ? data.displayName : displayName,
          photoURL: typeof data.photoURL === 'string' ? data.photoURL : photoURL,
          status,
          requestNote: typeof data.requestNote === 'string' ? data.requestNote : '',
          totalMastered: typeof data.totalMastered === 'number' ? data.totalMastered : 0,
          vocabMastered: typeof data.vocabMastered === 'number' ? data.vocabMastered : 0,
          rootsMastered: typeof data.rootsMastered === 'number' ? data.rootsMastered : 0,
          wocMastered: typeof data.wocMastered === 'number' ? data.wocMastered : 0,
          createdAt: (data.createdAt as Timestamp | undefined) ?? null,
          lastSeenAt: (data.lastSeenAt as Timestamp | undefined) ?? null,
        };
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }

  // Keep isolated PII email doc in sync (strictly owner/admin readable)
  if (user.email) {
    try {
      const privSnap = await getDoc(privateRef);
      if (!privSnap.exists()) {
        await setDoc(privateRef, {
          uid: user.uid,
          email: user.email,
          updatedAt: serverTimestamp(),
        });
      } else if (privSnap.data().email !== user.email) {
        await updateDoc(privateRef, {
          email: user.email,
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, privatePath);
    }
  }

  return profile;
}

export async function fetchUserProfile(uid: string): Promise<MemberProfile | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      uid,
      displayName: typeof data.displayName === 'string' ? data.displayName : 'Member',
      photoURL: typeof data.photoURL === 'string' ? data.photoURL : '',
      status: (data.status as MemberStatus) || 'pending',
      requestNote: typeof data.requestNote === 'string' ? data.requestNote : '',
      totalMastered: typeof data.totalMastered === 'number' ? data.totalMastered : 0,
      vocabMastered: typeof data.vocabMastered === 'number' ? data.vocabMastered : 0,
      rootsMastered: typeof data.rootsMastered === 'number' ? data.rootsMastered : 0,
      wocMastered: typeof data.wocMastered === 'number' ? data.wocMastered : 0,
      createdAt: (data.createdAt as Timestamp | undefined) ?? null,
      lastSeenAt: (data.lastSeenAt as Timestamp | undefined) ?? null,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function loadUserProgress(uid: string): Promise<ProgressDecks> {
  const path = `users/${uid}/progress`;
  try {
    const snap = await getDocs(collection(db, 'users', uid, 'progress'));
    const decks: ProgressDecks = { main: [], vocab: [], roots: [], woc: [] };
    snap.forEach((docSnap) => {
      const key = docSnap.id as DeckKey;
      if (!DECK_KEYS.includes(key)) return;
      const raw = docSnap.data().itemIds;
      if (Array.isArray(raw)) {
        decks[key] = raw
          .filter((item): item is string => typeof item === 'string')
          .slice(0, MAX_ITEM_IDS);
      }
    });
    return decks;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveProgressDeck(
  uid: string,
  deckKey: DeckKey,
  itemIds: string[]
): Promise<void> {
  const cleanIds = Array.from(new Set(itemIds)).slice(0, MAX_ITEM_IDS);
  const deckPath = `users/${uid}/progress/${deckKey}`;
  const userPath = `users/${uid}`;

  try {
    const deckRef = doc(db, 'users', uid, 'progress', deckKey);
    const existing = await getDoc(deckRef);
    if (existing.exists()) {
      await updateDoc(deckRef, {
        itemIds: cleanIds,
        count: cleanIds.length,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(deckRef, {
        ownerId: uid,
        deckKey,
        itemIds: cleanIds,
        count: cleanIds.length,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, deckPath);
  }

  // Update summary count on parent member profile (rules allow active owner & admin)
  const countFieldMap: Record<DeckKey, string> = {
    main: 'totalMastered',
    vocab: 'vocabMastered',
    roots: 'rootsMastered',
    woc: 'wocMastered',
  };
  try {
    await updateDoc(doc(db, 'users', uid), {
      [countFieldMap[deckKey]]: cleanIds.length,
      lastSeenAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }
}

export async function listAllMembers(): Promise<AdminMemberView[]> {
  const usersPath = 'users';
  const adminsPath = 'admins';
  try {
    const [usersSnap, adminsSnap] = await Promise.all([
      getDocs(query(collection(db, 'users'), limit(50))),
      getDocs(query(collection(db, 'admins'), limit(50))),
    ]);

    const adminUidSet = new Set<string>();
    adminsSnap.forEach((docSnap) => {
      adminUidSet.add(docSnap.id);
    });

    const memberPromises = usersSnap.docs.map(async (userDoc): Promise<AdminMemberView> => {
      const data = userDoc.data();
      const uid = userDoc.id;
      let email = '';
      try {
        const privSnap = await getDoc(doc(db, 'users', uid, 'private', 'info'));
        if (privSnap.exists() && typeof privSnap.data().email === 'string') {
          email = privSnap.data().email;
        }
      } catch {
        // Fallback quietly if a member has no private doc yet
      }

      const bootstrapped = isBootstrappedAdminEmail(email);
      return {
        uid,
        displayName: typeof data.displayName === 'string' ? data.displayName : 'Member',
        photoURL: typeof data.photoURL === 'string' ? data.photoURL : '',
        status: (data.status as MemberStatus) || 'pending',
        requestNote: typeof data.requestNote === 'string' ? data.requestNote : '',
        totalMastered: typeof data.totalMastered === 'number' ? data.totalMastered : 0,
        vocabMastered: typeof data.vocabMastered === 'number' ? data.vocabMastered : 0,
        rootsMastered: typeof data.rootsMastered === 'number' ? data.rootsMastered : 0,
        wocMastered: typeof data.wocMastered === 'number' ? data.wocMastered : 0,
        createdAt: (data.createdAt as Timestamp | undefined) ?? null,
        lastSeenAt: (data.lastSeenAt as Timestamp | undefined) ?? null,
        email,
        isBootstrappedAdmin: bootstrapped,
        isAdmin: bootstrapped || adminUidSet.has(uid),
      };
    });

    const members = await Promise.all(memberPromises);
    return members.sort((a, b) => {
      if (a.isBootstrappedAdmin !== b.isBootstrappedAdmin) {
        return a.isBootstrappedAdmin ? -1 : 1;
      }
      const statusOrder: Record<MemberStatus, number> = {
        pending: 0,
        active: 1,
        blocked: 2,
      };
      if (statusOrder[a.status] !== statusOrder[b.status]) {
        return statusOrder[a.status] - statusOrder[b.status];
      }
      const aTime = a.lastSeenAt?.toMillis() ?? 0;
      const bTime = b.lastSeenAt?.toMillis() ?? 0;
      return bTime - aTime;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, `${usersPath}|${adminsPath}`);
  }
}

export async function updateMemberStatus(
  targetUid: string,
  status: MemberStatus
): Promise<void> {
  const path = `users/${targetUid}`;
  try {
    await updateDoc(doc(db, 'users', targetUid), {
      status,
      lastSeenAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function setMemberAdminRole(
  targetUid: string,
  email: string,
  addedByUid: string,
  makeAdmin: boolean
): Promise<void> {
  const path = `admins/${targetUid}`;
  try {
    if (makeAdmin) {
      await setDoc(doc(db, 'admins', targetUid), {
        uid: targetUid,
        email: email.slice(0, 254),
        addedBy: addedByUid,
        createdAt: serverTimestamp(),
      });
    } else {
      await deleteDoc(doc(db, 'admins', targetUid));
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteMemberRecord(targetUid: string): Promise<void> {
  const path = `users/${targetUid}`;
  try {
    const progressSnap = await getDocs(collection(db, 'users', targetUid, 'progress'));
    await Promise.all(progressSnap.docs.map((d) => deleteDoc(d.ref)));
    await deleteDoc(doc(db, 'users', targetUid, 'private', 'info'));
    await deleteDoc(doc(db, 'users', targetUid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
