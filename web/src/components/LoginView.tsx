import { useState } from 'react';
import { AlertCircle, Loader2, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

type Mode = 'login' | 'register';

export function LoginView() {
  const { signIn, register, signInWithGoogle } = useAuth();

  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      if (mode === 'login') {
        await signIn(email, password);
      } else {
        await register(email, password);
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Authentication failed';
      // Strip the Firebase prefix to show a cleaner message
      setError(msg.replace(/^Firebase:\s*/, '').replace(/\s*\(auth\/.*\)\.?$/, ''));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setGoogleBusy(true);
    try {
      await signInWithGoogle();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Google sign-in failed';
      setError(msg.replace(/^Firebase:\s*/, '').replace(/\s*\(auth\/.*\)\.?$/, ''));
    } finally {
      setGoogleBusy(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ backgroundColor: 'var(--bg-page)' }}
    >
      <div
        className="w-full max-w-[400px] rounded-[12px] border p-8 animate-enter"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-hairline)',
          boxShadow: 'var(--shadow-float)',
        }}
      >
        {/* Header */}
        <div className="flex items-center gap-2.5 mb-6">
          <span
            className="w-8 h-8 rounded-[8px] flex items-center justify-center font-mono text-[13px] font-bold tracking-tight bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm"
          >
            hk
          </span>
          <span
            className="text-[20px] font-semibold tracking-[-0.02em]"
            style={{ color: 'var(--text-primary)' }}
          >
            hkPreparation
          </span>
        </div>

        <h2
          className="text-[22px] font-semibold tracking-[-0.02em] mb-1"
          style={{ color: 'var(--text-primary)' }}
        >
          {mode === 'login' ? 'Sign in' : 'Create account'}
        </h2>
        <p className="text-[13px] mb-6" style={{ color: 'var(--text-muted)' }}>
          {mode === 'login'
            ? 'Enter your credentials to access the dashboard.'
            : 'Register a new account to get started.'}
        </p>

        {/* Error banner */}
        {error && (
          <div
            className="flex items-start gap-2 mb-4 rounded-[8px] px-3 py-2.5 text-[13px]"
            style={{
              backgroundColor: 'var(--negative-soft)',
              color: 'var(--negative)',
            }}
          >
            <AlertCircle size={16} strokeWidth={1.5} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-[13px] font-medium mb-1.5"
              style={{ color: 'var(--text-secondary)' }}
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-9 px-3 rounded-[8px] border text-[14px] transition-colors ease-unslop duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg-page)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-[13px] font-medium mb-1.5"
              style={{ color: 'var(--text-secondary)' }}
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-9 px-3 rounded-[8px] border text-[14px] transition-colors ease-unslop duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg-page)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
              placeholder={mode === 'register' ? 'Min. 6 characters' : ''}
            />
          </div>

          <button
            type="submit"
            disabled={busy}
            className="w-full h-10 rounded-[8px] flex items-center justify-center gap-2 text-[14px] font-medium transition-opacity ease-unslop duration-150 disabled:opacity-60"
            style={{
              backgroundColor: 'var(--btn-primary-bg)',
              color: 'var(--btn-primary-fg)',
            }}
          >
            {busy ? (
              <Loader2 size={16} strokeWidth={1.5} className="animate-spin" />
            ) : mode === 'login' ? (
              <>
                <LogIn size={16} strokeWidth={1.5} />
                Sign in
              </>
            ) : (
              <>
                <UserPlus size={16} strokeWidth={1.5} />
                Create account
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t" style={{ borderColor: 'var(--border-hairline)' }} />
          </div>
          <div className="relative flex justify-center text-[12px]">
            <span
              className="px-2"
              style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-muted)' }}
            >
              Or continue with
            </span>
          </div>
        </div>

        {/* Google Sign In Button */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={busy || googleBusy}
          className="w-full h-10 rounded-[8px] border flex items-center justify-center gap-2 text-[14px] font-medium transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)] disabled:opacity-60"
          style={{
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-primary)',
            backgroundColor: 'var(--bg-page)',
          }}
        >
          {googleBusy ? (
            <Loader2 size={16} strokeWidth={1.5} className="animate-spin" />
          ) : (
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
          )}
          <span>Google</span>
        </button>

        {/* Toggle mode */}
        <p className="mt-5 text-center text-[13px]" style={{ color: 'var(--text-muted)' }}>
          {mode === 'login' ? (
            <>
              No account?{' '}
              <button
                type="button"
                onClick={() => { setMode('register'); setError(null); }}
                className="font-medium hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                Register
              </button>
            </>
          ) : (
            <>
              Already registered?{' '}
              <button
                type="button"
                onClick={() => { setMode('login'); setError(null); }}
                className="font-medium hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                Sign in
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
