import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { LoginView } from './components/LoginView';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { Loader2 } from 'lucide-react';
import './index.css';

/**
 * Renders either the login screen or the main app depending on auth state.
 * No React Router needed — the app already uses section-based navigation.
 */
function AuthGate() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: 'var(--bg-page)' }}
      >
        <Loader2
          size={24}
          strokeWidth={1.5}
          className="animate-spin"
          style={{ color: 'var(--text-muted)' }}
        />
      </div>
    );
  }

  if (!user) {
    return <LoginView />;
  }

  return <App />;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <AuthGate />
    </AuthProvider>
  </StrictMode>,
);

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.error('Service worker registration failed:', err);
    });
  });
}
