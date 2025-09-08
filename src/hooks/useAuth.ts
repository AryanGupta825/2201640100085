import { useState } from 'react';

export function useAuth() {
  const [token, setToken] = useState<string | null>(null);

  const saveToken = (newToken: string) => {
    setToken(newToken);
    // Optionally save to localStorage for persistence:
    localStorage.setItem('authToken', newToken);
  };

  const loadToken = () => {
    const stored = localStorage.getItem('authToken');
    if (stored) setToken(stored);
  };

  const clearToken = () => {
    setToken(null);
    localStorage.removeItem('authToken');
  };

  return { token, saveToken, loadToken, clearToken };
}
