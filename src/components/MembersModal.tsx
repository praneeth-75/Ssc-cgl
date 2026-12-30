import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Ban,
  CheckCircle2,
  Clock,
  RefreshCw,
  Search,
  Shield,
  ShieldOff,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  AdminMemberView,
  deleteMemberRecord,
  listAllMembers,
  MemberStatus,
  setMemberAdminRole,
  updateAppConfig,
  updateMemberStatus,
} from '../services/memberService';

interface MembersModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPendingCountChange?: (count: number) => void;
}

type StatusFilter = 'all' | MemberStatus;

function formatRelativeTime(ms?: number): string {
  if (!ms) return 'Never';
  const diffSec = Math.floor((Date.now() - ms) / 1000);
  if (diffSec < 60) return 'Just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 30) return `${diffDay}d ago`;
  return new Date(ms).toLocaleDateString();
}

export function MembersModal({
  isOpen,
  onClose,
  onPendingCountChange,
}: MembersModalProps) {
  const { user, appConfig, updateAppConfigLocal } = useAuth();
  const [members, setMembers] = useState<AdminMemberView[]>([]);
  const [loading, setLoading] = useState(false);
  const [savingConfig, setSavingConfig] = useState(false);
  const [busyUid, setBusyUid] = useState<string | null>(null);
  const [confirmDeleteUid, setConfirmDeleteUid] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');

  const loadMembers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await listAllMembers();
      setMembers(list);
      onPendingCountChange?.(list.filter((m) => m.status === 'pending').length);
    } catch (err) {
      console.error('Failed to load members:', err);
      setError('Could not load member list. Please try refreshing.');
    } finally {
      setLoading(false);
    }
  }, [onPendingCountChange]);

  useEffect(() => {
    if (!isOpen) return;
    void loadMembers();
  }, [isOpen, loadMembers]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleToggleApproval = async () => {
    if (!user) return;
    setSavingConfig(true);
    setError(null);
    try {
      const next = await updateAppConfig(!appConfig.requireApproval, user.uid);
      updateAppConfigLocal(next);
    } catch (err) {
      console.error('Failed to update access mode:', err);
      setError('Failed to update sign-in access mode.');
    } finally {
      setSavingConfig(false);
    }
  };

  const handleStatusChange = async (targetUid: string, nextStatus: MemberStatus) => {
    setBusyUid(targetUid);
    setError(null);
    try {
      await updateMemberStatus(targetUid, nextStatus);
      const updated = members.map((m) =>
        m.uid === targetUid ? { ...m, status: nextStatus } : m
      );
      setMembers(updated);
      onPendingCountChange?.(updated.filter((m) => m.status === 'pending').length);
    } catch (err) {
      console.error('Failed to update member status:', err);
      setError('Could not update member status.');
    } finally {
      setBusyUid(null);
    }
  };

  const handleToggleAdmin = async (member: AdminMemberView) => {
    if (!user || member.isBootstrappedAdmin) return;
    setBusyUid(member.uid);
    setError(null);
    try {
      const makeAdmin = !member.isAdmin;
      await setMemberAdminRole(member.uid, member.email || 'member@local', user.uid, makeAdmin);
      setMembers((prev) =>
        prev.map((m) => (m.uid === member.uid ? { ...m, isAdmin: makeAdmin } : m))
      );
    } catch (err) {
      console.error('Failed to update admin role:', err);
      setError('Could not update admin role.');
    } finally {
      setBusyUid(null);
    }
  };

  const handleDeleteMember = async (targetUid: string) => {
    setBusyUid(targetUid);
    setError(null);
    try {
      await deleteMemberRecord(targetUid);
      setConfirmDeleteUid(null);
      const updated = members.filter((m) => m.uid !== targetUid);
      setMembers(updated);
      onPendingCountChange?.(updated.filter((m) => m.status === 'pending').length);
    } catch (err) {
      console.error('Failed to delete member:', err);
      setError('Could not remove member record.');
    } finally {
      setBusyUid(null);
    }
  };

  const counts = useMemo(() => {
    return {
      all: members.length,
      active: members.filter((m) => m.status === 'active').length,
      pending: members.filter((m) => m.status === 'pending').length,
      blocked: members.filter((m) => m.status === 'blocked').length,
    };
  }, [members]);

  const filteredMembers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members.filter((m) => {
      if (statusFilter !== 'all' && m.status !== statusFilter) return false;
      if (!q) return true;
      return (
        m.displayName.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q)
      );
    });
  }, [members, query, statusFilter]);

  if (!isOpen) return null;

  return (
    <div
      className="no-print animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="members-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-pop flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400">
              <Users className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="members-modal-title"
                className="text-base font-bold text-slate-900 sm:text-lg dark:text-slate-50"
              >
                Manage Members
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Control who can access Praneeth&apos;s Web Sheet and review member mastery
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadMembers()}
              disabled={loading}
              title="Refresh member list"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close members console"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Access Mode Setting Bar */}
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 bg-slate-50/80 px-5 py-3.5 sm:flex-row sm:items-center sm:px-6 dark:border-slate-800 dark:bg-slate-950/60">
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
              New Member Access Mode
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {appConfig.requireApproval
                ? 'Approval required: New Google sign-ins wait in Pending until you approve them.'
                : 'Open access: Anyone signing in with a verified Google account enters immediately.'}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={appConfig.requireApproval}
            disabled={savingConfig}
            onClick={() => void handleToggleApproval()}
            className={`inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 disabled:opacity-60 ${
              appConfig.requireApproval
                ? 'border-amber-300 bg-amber-100 text-amber-900 hover:bg-amber-200/70 dark:border-amber-500/40 dark:bg-amber-500/20 dark:text-amber-200'
                : 'border-emerald-300 bg-emerald-100 text-emerald-900 hover:bg-emerald-200/70 dark:border-emerald-500/40 dark:bg-emerald-500/20 dark:text-emerald-200'
            }`}
          >
            {savingConfig
              ? 'Saving...'
              : appConfig.requireApproval
                ? 'Require Approval: ON'
                : 'Open Sign-In: ON'}
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 dark:border-slate-800">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
            {(
              [
                { id: 'all', label: 'All', count: counts.all },
                { id: 'active', label: 'Active', count: counts.active },
                { id: 'pending', label: 'Pending', count: counts.pending },
                { id: 'blocked', label: 'Blocked', count: counts.blocked },
              ] as { id: StatusFilter; label: string; count: number }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  statusFilter === tab.id
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {tab.label}
                <span className="ml-1.5 font-mono text-[11px] opacity-75 tabular-nums">
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or email..."
              className="h-8.5 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="border-b border-rose-200 bg-rose-50 px-6 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-500/30 dark:bg-rose-950/60 dark:text-rose-200">
            {error}
          </div>
        )}

        {/* Member List */}
        <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6">
          {loading && members.length === 0 ? (
            <div className="py-14 text-center text-sm text-slate-500 dark:text-slate-400">
              Loading members...
            </div>
          ) : filteredMembers.length === 0 ? (
            <div className="py-14 text-center text-sm text-slate-500 dark:text-slate-400">
              No members match this filter.
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredMembers.map((member) => {
                const isBusy = busyUid === member.uid;
                const isSelf = member.uid === user?.uid;
                const initial = member.displayName.charAt(0).toUpperCase() || 'M';
                return (
                  <div
                    key={member.uid}
                    className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    {/* Identity & Progress */}
                    <div className="flex min-w-0 items-start gap-3">
                      {member.photoURL ? (
                        <img
                          src={member.photoURL}
                          alt={member.displayName}
                          referrerPolicy="no-referrer"
                          className="h-9 w-9 shrink-0 rounded-full border border-slate-200 object-cover dark:border-slate-700"
                        />
                      ) : (
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                          {initial}
                        </div>
                      )}

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {member.displayName}
                          </span>
                          {member.isBootstrappedAdmin ? (
                            <span className="text-[11px] font-bold uppercase tracking-wide text-blue-700 dark:text-blue-400">
                              Owner
                            </span>
                          ) : member.isAdmin ? (
                            <span className="text-[11px] font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                              Admin
                            </span>
                          ) : null}
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                              member.status === 'active'
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : member.status === 'pending'
                                  ? 'text-amber-700 dark:text-amber-400'
                                  : 'text-rose-700 dark:text-rose-400'
                            }`}
                          >
                            {member.status === 'active' ? (
                              <CheckCircle2 className="h-3 w-3" />
                            ) : member.status === 'pending' ? (
                              <Clock className="h-3 w-3" />
                            ) : (
                              <Ban className="h-3 w-3" />
                            )}
                            {member.status.charAt(0).toUpperCase() + member.status.slice(1)}
                          </span>
                        </div>

                        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                          {member.email || 'Email hidden'} · Active{' '}
                          {formatRelativeTime(member.lastSeenAt?.toMillis())}
                        </p>

                        {member.requestNote && (
                          <p className="mt-1.5 rounded-md border border-amber-200/80 bg-amber-50/80 px-2.5 py-1 text-xs italic text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
                            &ldquo;{member.requestNote}&rdquo;
                          </p>
                        )}

                        <p className="mt-1 font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                          Sheet {member.totalMastered} · Vocab {member.vocabMastered} · Roots{' '}
                          {member.rootsMastered} · WOC {member.wocMastered}
                        </p>
                      </div>
                    </div>

                    {/* Member Actions */}
                    <div className="flex flex-wrap items-center gap-1.5 sm:shrink-0">
                      {!member.isBootstrappedAdmin && (
                        <>
                          {member.status === 'pending' && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleStatusChange(member.uid, 'active')}
                              className="cursor-pointer rounded-md bg-emerald-700 px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 disabled:opacity-50 whitespace-nowrap"
                            >
                              Approve
                            </button>
                          )}

                          {member.status === 'active' && !isSelf && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleStatusChange(member.uid, 'blocked')}
                              className="cursor-pointer rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 disabled:opacity-50 dark:border-rose-500/35 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-950/80 whitespace-nowrap"
                            >
                              Block
                            </button>
                          )}

                          {member.status === 'blocked' && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleStatusChange(member.uid, 'active')}
                              className="cursor-pointer rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 disabled:opacity-50 dark:border-emerald-500/35 dark:bg-emerald-950/50 dark:text-emerald-300 whitespace-nowrap"
                            >
                              Reactivate
                            </button>
                          )}

                          {!isSelf && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleToggleAdmin(member)}
                              title={member.isAdmin ? 'Remove Admin access' : 'Grant Admin access'}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
                            >
                              {member.isAdmin ? (
                                <>
                                  <ShieldOff className="h-3.5 w-3.5" />
                                  Revoke Admin
                                </>
                              ) : (
                                <>
                                  <Shield className="h-3.5 w-3.5" />
                                  Make Admin
                                </>
                              )}
                            </button>
                          )}

                          {!isSelf && (
                            confirmDeleteUid === member.uid ? (
                              <div className="flex items-center gap-1 rounded-md border border-rose-300 bg-rose-50 px-1.5 py-0.5 dark:border-rose-500/40 dark:bg-rose-950/70">
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => void handleDeleteMember(member.uid)}
                                  className="cursor-pointer px-1.5 py-0.5 text-xs font-semibold text-rose-700 hover:underline dark:text-rose-200"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteUid(null)}
                                  className="cursor-pointer px-1 py-0.5 text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => setConfirmDeleteUid(member.uid)}
                                title="Remove member record"
                                aria-label={`Remove ${member.displayName}`}
                                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:border-rose-500/40 dark:hover:text-rose-300"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )
                          )}
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
