import { useEffect, useState } from 'react';
import styles from './Login.module.css';
import Header from '../components/Header';
import { authService } from '../services/authService';

interface LoginProps {
  onLoginSuccess: (accessToken: string, sheetId: string) => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check if we're in callback
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (authService.handleCallback(params)) {
      const token = localStorage.getItem('access_token');
      const sheetId = localStorage.getItem('sheet_id');
      if (token && sheetId) {
        onLoginSuccess(token, sheetId);
      }
    }
  }, [onLoginSuccess]);

  const handleLogin = async () => {
    setLoading(true);
    setError(null);

    try {
      const { auth_url } = await authService.getLoginUrl();
      // Redirect to Google OAuth
      window.location.href = auth_url;
    } catch (err: any) {
      setError(err.message || 'Failed to initiate login');
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <Header />
      <div className={styles.content}>
        <h2 className={styles.title}>Welcome</h2>
        <p className={styles.subtitle}>Start your gratitude journey today</p>
        <p className={styles.description}>
          Sign in with Google to create your personal gratitude journal and store your entries securely in your Google Drive.
        </p>

        {error && <div className={styles.error}>{error}</div>}

        <button
          className={styles.loginBtn}
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? 'Signing in...' : 'Sign in with Google'}
        </button>
      </div>
    </div>
  );
}