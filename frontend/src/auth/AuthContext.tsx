import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { apiRequest } from '../services/api'

export interface Account { id: string; email: string; displayName: string | null }
interface AuthState {
  account: Account | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, displayName?: string) => Promise<void>
  signOut: () => Promise<void>
}
const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<Account | null>(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    apiRequest<Account>('/me').then(setAccount).catch(() => setAccount(null)).finally(() => setLoading(false))
  }, [])
  const value = useMemo<AuthState>(() => ({
    account, loading,
    async signIn(email, password) { setAccount(await apiRequest<Account>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })) },
    async register(email, password, displayName) { setAccount(await apiRequest<Account>('/auth/register', { method: 'POST', body: JSON.stringify({ email, password, ...(displayName ? { displayName } : {}) }) })) },
    async signOut() { await apiRequest('/auth/logout', { method: 'POST' }); setAccount(null) },
  }), [account, loading])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const state = useContext(AuthContext)
  if (!state) throw new Error('useAuth must be used within AuthProvider')
  return state
}
