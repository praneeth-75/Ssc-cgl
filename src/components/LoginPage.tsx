import { useState } from 'react';
import {
  Ban,
  BookOpen,
  Brain,
  Calculator,
  CheckCircle2,
  Clock,
  Globe2,
  Lock,
  LogOut,
  Moon,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface LoginPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

function GoogleIcon() {
  return (
    <svg className="h-4.5 w-4.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

const PREVIEW_CARDS = [
  {
    icon: Calculator,
    title: 'Quantitative Aptitude',
    stat: 'Tables 1–20 · 3D Atlas',
    sample: 'sin²θ + cos²θ = 1 · Vol = ⅓πr²h',
    accent: 'border-blue-500/30 bg-blue-50/70 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300',
    floatClass: 'animate-float-slow',
  },
  {
    icon: Sparkles,
    title: 'English Vault',
    stat: '538 OWS · 437 Idioms',
    sample: 'SPECT = look · CRED = believe',
    accent: 'border-emerald-500/30 bg-emerald-50/70 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
    floatClass: 'animate-float-delayed',
  },
  {
    icon: Brain,
    title: 'Reasoning & Tricks',
    stat: 'EJOTY · Clock · Dice',
    sample: 'Angle = |30H − 11/2 M|',
    accent: 'border-amber-500/30 bg-amber-50/70 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300',
    floatClass: 'animate-float-delayed',
  },
  {
    icon: Globe2,
    title: 'General Studies',
    stat: 'Polity · History · Science',
    sample: 'Art. 32 · Right to Remedies',
    accent: 'border-indigo-500/30 bg-indigo-50/70 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300',
    floatClass: 'animate-float-slow',
  },
];

export function LoginPage({ isDark, onToggleTheme }: LoginPageProps) {
  const {
    user,
    profile,
    isAdmin,
    appConfig,
    authError,
    isSigningIn,
    signInWithGoogle,
    signOutUser,
    refreshProfile,
    submitRequestNote,
  } = useAuth();

  const [refreshing, setRefreshing] = useState(false);
  const [noteDraft, setNoteDraft] = useState(profile?.requestNote ?? '');
  const [savingNote, setSavingNote] = useState(false);
  const [noteSaved, setNoteSaved] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await refreshProfile();
    } finally {
      setRefreshing(false);
    }
  };

  const handleSendNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteDraft.trim()) return;
    setSavingNote(true);
    setNoteSaved(false);
    try {
      await submitRequestNote(noteDraft);
      setNoteSaved(true);
      window.setTimeout(() => setNoteSaved(false), 3000);
    } finally {
      setSavingNote(false);
    }
  };

  const isPending = Boolean(user && profile && !isAdmin && profile.status === 'pending');
  const isBlocked = Boolean(user && profile && !isAdmin && profile.status === 'blocked');

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      {/* Subtle Ambient Background Motion */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="animate-ambient-drift absolute -top-28 -left-24 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl dark:bg-blue-600/15" />
        <div
          className="animate-ambient-drift absolute right-[-6rem] bottom-[-4rem] h-96 w-96 rounded-full bg-emerald-400/18 blur-3xl dark:bg-emerald-500/12"
          style={{ animationDelay: '-5s' }}
        />
      </div>

      {/* Top Bar */}
      <header className="relative z-10 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-sm">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <span className="block text-sm font-bold tracking-tight text-slate-900 sm:text-base dark:text-slate-50">
                Praneeth&apos;s Web Sheet
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700/80 dark:bg-slate-900 dark:text-amber-300 dark:hover:bg-slate-800"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-4 py-10 sm:px-6">
        {isPending ? (
          <div className="animate-modal-pop w-full max-w-lg rounded-2xl border border-amber-200/90 bg-white/95 p-7 shadow-lg backdrop-blur-sm sm:p-8 dark:border-amber-500/30 dark:bg-slate-900/95">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                <Clock className="h-6 w-6 animate-pulse" aria-hidden="true" />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
                <Lock className="h-3 w-3" aria-hidden="true" />
                Permission Requested
              </span>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
              Waiting for Admin Approval
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Hi <span className="font-semibold text-slate-900 dark:text-slate-100">{profile?.displayName}</span>, your request for{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-100">{user?.email}</span>{' '}
              has been sent to the sheet admin. Once approved, you&apos;ll get instant access with your own cloud-synced mastery tracker.
            </p>

            {/* Optional Note to Admin */}
            <form onSubmit={(e) => void handleSendNote(e)} className="mt-5 space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <label
                htmlFor="access-request-note"
                className="block text-xs font-bold text-slate-700 dark:text-slate-200"
              >
                Optional message for the admin
              </label>
              <textarea
                id="access-request-note"
                rows={2}
                maxLength={240}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="e.g., Preparing for SSC CGL Tier-1 — please approve my access."
                className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {noteSaved
                    ? 'Note saved for admin review.'
                    : profile?.requestNote
                      ? 'Current note sent to admin.'
                      : `${noteDraft.length}/240 characters`}
                </span>
                <button
                  type="submit"
                  disabled={savingNote || !noteDraft.trim()}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-3 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
                >
                  <Send className="h-3 w-3" aria-hidden="true" />
                  {savingNote ? 'Sending...' : profile?.requestNote ? 'Update Note' : 'Send Note'}
                </button>
              </div>
            </form>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={handleRefresh}
                disabled={refreshing}
                className="inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-60 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap"
              >
                <RefreshCw
                  className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                {refreshing ? 'Checking...' : 'Check Approval Status'}
              </button>
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Sign Out
              </button>
            </div>
          </div>
        ) : isBlocked ? (
          <div className="animate-modal-pop w-full max-w-md rounded-2xl border border-rose-200 bg-white/95 p-7 shadow-lg backdrop-blur-sm dark:border-rose-500/30 dark:bg-slate-900/95">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
              <Ban className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Access Restricted
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Access for{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {user?.email}
              </span>{' '}
              has been paused by the sheet administrator. Please reach out if you believe this is a mistake.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Sign Out
              </button>
            </div>
          </div>
        ) : (
          <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Showcase Column */}
            <div className="animate-page-in lg:col-span-7">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Interactive SSC CGL Study Hub
              </p>
              <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] dark:text-slate-50">
                Study faster with animated flip cards &amp; personal cloud mastery.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                Every formula, root word, idiom, and grammar rule organized in one flexible workspace. Customize your layout density, switch animations anytime, and keep your progress private.
              </p>

              {/* Animated Subject Preview Grid */}
              <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
                {PREVIEW_CARDS.map((card, i) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.title}
                      className={`card-hover-lift animate-page-in stagger-${i + 1} ${card.floatClass} rounded-xl border border-slate-200/90 bg-white/90 p-4 shadow-xs backdrop-blur-xs dark:border-slate-800/90 dark:bg-slate-900/85`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${card.accent}`}>
                          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <h2 className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                            {card.title}
                          </h2>
                          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            {card.stat}
                          </p>
                          <p className="mt-1.5 truncate font-mono text-[11px] text-slate-700 dark:text-slate-300">
                            {card.sample}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Sign-In Card */}
            <div className="animate-page-in stagger-2 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-7 shadow-xl shadow-slate-900/5 backdrop-blur-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/95 dark:shadow-black/30">
                <div className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {appConfig.requireApproval
                      ? 'Admin approval required for new members'
                      : 'Sign in to open your study sheet'}
                  </span>
                </div>

                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                  Welcome back
                </h2>
                <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                  Continue with Google to open your sheet or request permission to join.
                </p>

                {authError && (
                  <div
                    role="alert"
                    className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-500/40 dark:bg-rose-950/60 dark:text-rose-200"
                  >
                    {authError}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  disabled={isSigningIn}
                  className="card-hover-lift mt-6 flex h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-slate-800 shadow-xs transition-colors hover:border-blue-400 hover:bg-blue-50/40 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-blue-500/60 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <GoogleIcon />
                  {isSigningIn ? 'Connecting...' : 'Continue with Google'}
                </button>

                <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
                    <span>New members request access and wait for admin approval before viewing the sheet</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>Every approved member gets private mastery tracking synced across devices</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
