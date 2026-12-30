import { useEffect, useRef, useState } from 'react';
import {
  Cloud,
  CloudOff,
  LogOut,
  Maximize2,
  Minimize2,
  Moon,
  Printer,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  Trophy,
  Users,
} from 'lucide-react';
import type { SyncStatus } from '../contexts/AuthContext';

export interface StudyPrefs {
  columns: 1 | 2 | 3;
  density: 'comfortable' | 'compact';
  reduceMotion: boolean;
  focusMode: boolean;
}

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onPrint: () => void;
  onResetProgress: () => void;
  masteredCount: number;
  totalCount: number;
  memberName?: string;
  memberPhotoURL?: string;
  isAdmin?: boolean;
  pendingMembersCount?: number;
  syncStatus?: SyncStatus;
  onOpenMembers?: () => void;
  onSignOut?: () => void;
  studyPrefs?: StudyPrefs;
  onChangeStudyPrefs?: (next: StudyPrefs) => void;
  quizScore?: number;
}

export function Header({
  isDark,
  onToggleTheme,
  onPrint,
  onResetProgress,
  masteredCount,
  totalCount,
  memberName,
  memberPhotoURL,
  isAdmin,
  pendingMembersCount = 0,
  syncStatus = 'idle',
  onOpenMembers,
  onSignOut,
  studyPrefs,
  onChangeStudyPrefs,
  quizScore = 0,
}: HeaderProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const confirmTimerRef = useRef<number | null>(null);
  const prefsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!confirmingReset) return;
    confirmTimerRef.current = window.setTimeout(() => {
      setConfirmingReset(false);
    }, 4500);
    return () => {
      if (confirmTimerRef.current !== null) {
        window.clearTimeout(confirmTimerRef.current);
      }
    };
  }, [confirmingReset]);

  useEffect(() => {
    if (!prefsOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (prefsRef.current && !prefsRef.current.contains(e.target as Node)) {
        setPrefsOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPrefsOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [prefsOpen]);

  const handleConfirmReset = () => {
    onResetProgress();
    setConfirmingReset(false);
  };

  const memberInitial = memberName?.trim().charAt(0).toUpperCase() || 'M';

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Title & Subtitle */}
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="truncate text-base font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-50">
              Praneeth&apos;s Web Sheet
            </h1>
            {isAdmin && (
              <span
                title="You are signed in as Admin"
                className="hidden items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-blue-700 sm:inline-flex dark:text-blue-400"
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Admin
              </span>
            )}
          </div>
          <p className="hidden truncate text-xs text-slate-500 sm:block dark:text-slate-400">
            Quantitative Aptitude · English · Reasoning · General Studies
          </p>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Quiet Cloud Sync Indicator */}
          {syncStatus !== 'idle' && (
            <span
              title={
                syncStatus === 'saving'
                  ? 'Saving progress to cloud...'
                  : syncStatus === 'error'
                    ? 'Cloud sync failed — will retry on next change'
                    : 'Progress synced to cloud'
              }
              className={`hidden items-center gap-1 px-1.5 text-[11px] font-medium xl:inline-flex whitespace-nowrap shrink-0 ${
                syncStatus === 'error'
                  ? 'text-rose-600 dark:text-rose-400'
                  : syncStatus === 'saving'
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-emerald-700 dark:text-emerald-400'
              }`}
            >
              {syncStatus === 'error' ? (
                <CloudOff className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {syncStatus === 'saving'
                ? 'Saving'
                : syncStatus === 'error'
                  ? 'Sync err'
                  : 'Synced'}
            </span>
          )}

          {/* Flexible Layout / View Settings Popover */}
          {studyPrefs && onChangeStudyPrefs && (
            <div ref={prefsRef} className="relative">
              <button
                type="button"
                onClick={() => setPrefsOpen((v) => !v)}
                aria-expanded={prefsOpen}
                aria-label="Customize study layout and animations"
                title="Layout, density & animations"
                className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  prefsOpen
                    ? 'border-blue-500 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-500/20 dark:text-blue-300'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden lg:inline">Layout</span>
              </button>

              {prefsOpen && (
                <div className="animate-modal-pop absolute right-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                  <p className="mb-3 text-xs font-bold text-slate-900 dark:text-slate-50">
                    Flexible Study View
                  </p>

                  {/* Columns */}
                  <div className="mb-3">
                    <span className="mb-1.5 block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Card Columns
                    </span>
                    <div className="grid grid-cols-3 gap-1">
                      {([1, 2, 3] as const).map((col) => (
                        <button
                          key={col}
                          type="button"
                          onClick={() =>
                            onChangeStudyPrefs({ ...studyPrefs, columns: col })
                          }
                          className={`cursor-pointer rounded-md border py-1.5 text-xs font-semibold transition-colors ${
                            studyPrefs.columns === col
                              ? 'border-blue-600 bg-blue-600 text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {col} Col
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Density */}
                  <div className="mb-3">
                    <span className="mb-1.5 block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Card Density
                    </span>
                    <div className="grid grid-cols-2 gap-1">
                      {(['comfortable', 'compact'] as const).map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() =>
                            onChangeStudyPrefs({ ...studyPrefs, density: d })
                          }
                          className={`cursor-pointer rounded-md border py-1.5 text-xs font-semibold capitalize transition-colors ${
                            studyPrefs.density === d
                              ? 'border-blue-600 bg-blue-600 text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Animations */}
                  <div className="mb-3">
                    <span className="mb-1.5 block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Animations
                    </span>
                    <div className="grid grid-cols-2 gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          onChangeStudyPrefs({ ...studyPrefs, reduceMotion: false })
                        }
                        className={`cursor-pointer rounded-md border py-1.5 text-xs font-semibold transition-colors ${
                          !studyPrefs.reduceMotion
                            ? 'border-blue-600 bg-blue-600 text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        Smooth On
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onChangeStudyPrefs({ ...studyPrefs, reduceMotion: true })
                        }
                        className={`cursor-pointer rounded-md border py-1.5 text-xs font-semibold transition-colors ${
                          studyPrefs.reduceMotion
                            ? 'border-blue-600 bg-blue-600 text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        Reduced
                      </button>
                    </div>
                  </div>

                  {/* Focus Mode */}
                  <button
                    type="button"
                    onClick={() =>
                      onChangeStudyPrefs({
                        ...studyPrefs,
                        focusMode: !studyPrefs.focusMode,
                      })
                    }
                    className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      studyPrefs.focusMode
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/50 dark:text-emerald-300'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {studyPrefs.focusMode ? (
                        <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      Focus Mode
                    </span>
                    <span>{studyPrefs.focusMode ? 'ON' : 'OFF'}</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Admin Members Console Button */}
          {isAdmin && onOpenMembers && (
            <button
              type="button"
              onClick={onOpenMembers}
              title="Manage registered members and approval requests"
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 text-xs font-semibold text-blue-800 transition-colors hover:bg-blue-100 sm:px-3 dark:border-blue-500/40 dark:bg-blue-500/15 dark:text-blue-300 dark:hover:bg-blue-500/25 whitespace-nowrap shrink-0"
            >
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Members</span>
              {pendingMembersCount > 0 && (
                <span className="inline-flex h-4 min-w-4 animate-pulse items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-bold text-white tabular-nums">
                  {pendingMembersCount}
                </span>
              )}
            </button>
          )}

          {confirmingReset ? (
            <div className="flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-2 py-1 dark:border-rose-500/40 dark:bg-rose-950/60">
              <span className="hidden text-xs font-medium text-rose-700 sm:inline dark:text-rose-200">
                Clear {masteredCount}?
              </span>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="cursor-pointer rounded-md bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 whitespace-nowrap shrink-0"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="cursor-pointer rounded-md px-2 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white whitespace-nowrap shrink-0"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              disabled={masteredCount === 0}
              title={
                masteredCount === 0
                  ? 'No progress to reset yet'
                  : `Reset ${masteredCount} of ${totalCount} mastered items`
              }
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-45 sm:px-3 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden xl:inline">Reset</span>
            </button>
          )}

          <button
            type="button"
            onClick={onPrint}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 sm:px-3 dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 whitespace-nowrap shrink-0"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">PDF</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-900 dark:text-amber-300 dark:hover:border-slate-600 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 shrink-0"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {/* Signed-in Member, Quiz Score & Sign Out */}
          {memberName && onSignOut && (
            <div className="flex items-center gap-1.5 border-l border-slate-200 pl-2 dark:border-slate-800">
              <div
                title={`${quizScore} correct quiz answers`}
                aria-label={`Quiz score: ${quizScore} correct answers`}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-amber-200/90 bg-amber-50 px-2 text-xs font-bold text-amber-800 tabular-nums whitespace-nowrap shrink-0 dark:border-amber-500/35 dark:bg-amber-950/35 dark:text-amber-300"
              >
                <Trophy className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <span>{quizScore}</span>
              </div>
              {memberPhotoURL ? (
                <img
                  src={memberPhotoURL}
                  alt={memberName}
                  title={memberName}
                  referrerPolicy="no-referrer"
                  className="hidden h-8 w-8 rounded-full border border-slate-200 object-cover sm:block dark:border-slate-700"
                />
              ) : (
                <div
                  title={memberName}
                  className="hidden h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-700 sm:flex dark:bg-slate-800 dark:text-slate-200"
                >
                  {memberInitial}
                </div>
              )}
              <button
                type="button"
                onClick={onSignOut}
                title={`Sign out (${memberName})`}
                aria-label="Sign out"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-rose-500/40 dark:hover:bg-rose-950/60 dark:hover:text-rose-300 shrink-0"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
