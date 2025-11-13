import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

interface User {
  id: string
  username: string
  email: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  signIn: (username: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (session?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single()
        
        if (profile) {
          setUser({
            id: session.user.id,
            username: profile.username,
            email: session.user.email || ''
          })
        }
      }
      setLoading(false)
    }
    initAuth()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single()
        
        if (profile) {
          setUser({
            id: session.user.id,
            username: profile.username,
            email: session.user.email || ''
          })
        }
      } else {
        setUser(null)
      }
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const signIn = async (username: string) => {
    const trimmedUsername = username.trim() || `user_${Date.now()}`
    
    const { data: authData, error: authError } = await supabase.auth.signInAnonymously()
    if (authError && authError.message !== 'User already registered') {
      const randomPassword = Math.random().toString(36).slice(-16) + 'A1!'
      const { data: newAuth, error: newError } = await supabase.auth.signUp({
        email: `${trimmedUsername}_${Date.now()}@anonymous.local`,
        password: randomPassword,
        options: {
          data: {
            username: trimmedUsername
          }
        }
      })
      if (newError) throw newError
    }

    const { data: { user: authUser } } = await supabase.auth.getUser()
    if (!authUser) throw new Error('Failed to authenticate')

    const { data: existingProfile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authUser.id)
      .single()

    if (!existingProfile) {
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({
          id: authUser.id,
          username: trimmedUsername,
          email: authUser.email
        })
      if (profileError) throw profileError
    } else {
      await supabase
        .from('profiles')
        .update({ username: trimmedUsername })
        .eq('id', authUser.id)
    }

    setUser({
      id: authUser.id,
      username: trimmedUsername,
      email: authUser.email || ''
    })
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
