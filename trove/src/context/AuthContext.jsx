import { createContext, useContext, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { loginRequest } from '../services/api.js';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [token, setToken] = useLocalStorage('bazaar-token', null);
  const [user, setUser] = useLocalStorage('bazaar-user', null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = async ({ username, password }) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await loginRequest({ username, password });
      setToken(data.token);
      setUser({ username });
      return true;
    } catch (err) {
      setError('Invalid username or password. Try mor_2314 / 83r5^_ (demo account).');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  const value = {
    token,
    user,
    error,
    isLoading,
    isAuthenticated: Boolean(token),
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
