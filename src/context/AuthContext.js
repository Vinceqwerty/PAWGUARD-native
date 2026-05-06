import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as api from '../api/api';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session on app launch
  useEffect(() => {
    (async () => {
      const token    = await AsyncStorage.getItem('token');
      const username = await AsyncStorage.getItem('username');
      if (token) setUser({ username });
      setLoading(false);
    })();
  }, []);

  async function signIn(username, password) {
    const data = await api.login({ username, password });
    await AsyncStorage.setItem('token',    data.token);
    await AsyncStorage.setItem('username', data.username);
    setUser({ username: data.username });
  }

  async function signUp(username, password, email) {
    const data = await api.register({ username, password, email });
    await AsyncStorage.setItem('token',    data.token);
    await AsyncStorage.setItem('username', data.username);
    setUser({ username: data.username });
  }

  async function signOut() {
    try { await api.logout(); } catch (_) {}
    await AsyncStorage.multiRemove(['token', 'username']);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}