'use client'

import { useRouter } from 'next/navigation'
import { createContext, useEffect, useState } from 'react'

const USER_STORAGE_KEY = 'user'

interface IAuthContext {
  email: string | null
  login: (email: string) => void
  logout: () => void
}

export const AuthContext = createContext<IAuthContext | null>(null)

interface AuthProviderProps {
  children: React.ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [email, setEmail] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const storedEmail = localStorage.getItem(USER_STORAGE_KEY)
    if (storedEmail) setEmail(storedEmail)
  }, [])

  const login = (userEmail: string) => {
    setEmail(userEmail)
    localStorage.setItem(USER_STORAGE_KEY, userEmail)
    router.push('/')
  }

  const logout = () => {
    setEmail(null)
    localStorage.removeItem(USER_STORAGE_KEY)
  }

  return (
    <AuthContext.Provider value={{ email, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
