// Signing in and out.
//
// Real accounts, kept by Supabase. The provider remembers who is signed in
// and tells the pages; `useUser` returns undefined while it is still
// checking, null when nobody is signed in, and the user when someone is.

import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabase.js'

const AuthContext = createContext(undefined)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined)

  useEffect(() => {
    let active = true

    supabase.auth.getSession().then(({ data }) => {
      if (active) setUser(data.session?.user ?? null)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => {
      active = false
      listener.subscription.unsubscribe()
    }
  }, [])

  return <AuthContext.Provider value={user}>{children}</AuthContext.Provider>
}

export function useUser() {
  return useContext(AuthContext)
}

export async function signUp(email, password) {
  const { error } = await supabase.auth.signUp({ email, password })
  if (error) throw error
}

export async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

// Turns Supabase's technical messages into something a person can act on.
export function authErrorMessage(error) {
  const message = error?.message ?? ''

  if (/invalid login credentials/i.test(message)) {
    return 'That email and password don\u2019t match. Check them and try again.'
  }
  if (/already registered|already exists/i.test(message)) {
    return 'An account with this email already exists. Try signing in instead.'
  }
  if (/password.*(at least|short)/i.test(message)) {
    return 'Please use a password with at least 6 characters.'
  }
  if (/confirm/i.test(message)) {
    return 'This project still asks people to confirm their email. Ask your teacher to turn that off in Supabase.'
  }
  if (/rate limit|too many/i.test(message)) {
    return 'Too many tries just now. Wait a minute, then try again.'
  }

  return 'Something went wrong. Please try again.'
}
