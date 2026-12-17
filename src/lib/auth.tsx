import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import { api, setAccessToken } from './api';

export interface User {
  id: number;
  email: string;
  role: 'patient' | 'doctor' | 'admin';
  firstName: string;
  lastName: string;
  phone?: string | null;
  wilaya?: string | null;
  commune?: string | null;
  avatarUrl?: string | null;
  lang: string;
  status: string;
  createdAt: string;
}

export interface DoctorProfile {
  user_id: number;
  specialty: string;
  bio: string;
  degree: string;
  years_experience: number;
  clinic_name: string;
  address: string;
  price: number;
  currency: string;
  whatsapp?: string | null;
  languages: string;
  consultation_types: string;
  verified: number;
  rating: number;
  reviews_count: number;
  accepts_cash: number;
  accepts_baridimob: number;
  created_at: string;
}

interface AuthState {
  user: User | null;
  doctor: DoctorProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (payload: Record<string, unknown> & { role: 'patient' | 'doctor' }) => Promise<User>;
  logout: () => Promise<void>;
  reload: () => Promise<void>;
  setUser: (u: User | null) => void;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [doctor, setDoctor] = useState<DoctorProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const loadMe = useCallback(async () => {
    try {
      const data = await api.get<{ user: User; doctor?: DoctorProfile }>('/auth/me');
      setUser(data.user);
      setDoctor(data.doctor ?? null);
    } catch {
      setUser(null);
      setDoctor(null);
    }
  }, []);

  useEffect(() => {
    (async () => {
      const ok = await api.refresh();
      if (ok) await loadMe();
      setLoading(false);
    })();
  }, [loadMe]);

  const login = useCallback(async (email: string, password: string) => {
    const data = await api.post<{ user: User; accessToken: string }>('/auth/login', { email, password }, { auth: false });
    setAccessToken(data.accessToken);
    setUser(data.user);
    await loadMe();
    return data.user;
  }, [loadMe]);

  const register = useCallback(
    async (payload: Record<string, unknown> & { role: 'patient' | 'doctor' }) => {
      const data = await api.post<{ user: User; accessToken: string }>('/auth/register', payload, { auth: false });
      setAccessToken(data.accessToken);
      setUser(data.user);
      await loadMe();
      return data.user;
    },
    [loadMe],
  );

  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout', {}, { auth: false });
    } catch {
      /* ignore */
    }
    setAccessToken(null);
    setUser(null);
    setDoctor(null);
  }, []);

  const reload = useCallback(async () => {
    if (user) await loadMe();
  }, [loadMe, user]);

  return (
    <AuthContext.Provider value={{ user, doctor, loading, login, register, logout, reload, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
