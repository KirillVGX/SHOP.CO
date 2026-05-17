import type { Session } from '@supabase/supabase-js'
import { useEffect, useMemo, useState } from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient'
import { syncGuestCartToSupabase } from '../services/cartService'
import { AuthContext, type AuthContextValue } from './AuthContextCore'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })

    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      if (nextSession?.user) {
        void syncGuestCartToSupabase(nextSession.user)
      }
    })

    return () => data.subscription.unsubscribe()
  }, [])

  const login = async (email: string, password: string) => {
    setLoading(true)
    setError('')

    if (!supabase) {
      setLoading(false)
      throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.')
    }

    const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)

    if (authError) {
      setError(authError.message)
      throw authError
    }

    await syncGuestCartToSupabase(data.user)
  }

  const register = async (email: string, password: string) => {
    setLoading(true)
    setError('')

    if (!supabase) {
      setLoading(false)
      throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.')
    }

    const { data, error: authError } = await supabase.auth.signUp({ email, password })
    setLoading(false)

    if (authError) {
      setError(authError.message)
      throw authError
    }

    await syncGuestCartToSupabase(data.user)
  }

  const logout = async () => {
    setLoading(true)
    setError('')

    if (supabase) {
      const { error: authError } = await supabase.auth.signOut()
      if (authError) setError(authError.message)
    }

    setLoading(false)
  }

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      session,
      loading,
      error,
      login,
      register,
      logout,
    }),
    [session, loading, error],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
