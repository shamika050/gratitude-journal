import { useState, useEffect } from 'react';
import Login from './pages/Login';
import Home from './pages/Home';
import { authService } from './services/authService';

function App() {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [sheetId, setSheetId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already authenticated
    const auth = authService.getStoredAuth();
    if (auth.isAuthenticated) {
      setAccessToken(auth.access_token);
      setSheetId(auth.sheet_id);
    }
    setLoading(false);
  }, []);

  const handleLoginSuccess = (token: string, sheetId: string) => {
    setAccessToken(token);
    setSheetId(sheetId);
  };

  const handleLogout = () => {
    authService.logout();
    setAccessToken(null);
    setSheetId(null);
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>;
  }

  if (!accessToken || !sheetId) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <Home
      accessToken={accessToken}
      sheetId={sheetId}
      onLogout={handleLogout}
    />
  );
}

export default App;