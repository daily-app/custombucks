"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { authApi, LoginRequest, SignupRequest } from "./api/auth-api"

interface User {
  email: string
  name: string
  avatar?: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  updateUser: (user: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Check for stored user session
    const storedUser = authApi.getUser()
    if (storedUser) {
      setUser(storedUser)
    }
  }, [])

  const login = async (email: string, password: string) => {
    try {
      const response = await authApi.login({ email, password })

      if (response.success) {
        // 토큰 저장
        authApi.saveTokens(response.data.accessToken, response.data.refreshToken)

        // 사용자 정보 저장
        const userData: User = {
          email: response.data.email,
          name: response.data.name,
        }
        authApi.saveUser(userData.email, userData.name)
        setUser(userData)
      } else {
        throw new Error(response.message || '로그인에 실패했습니다.')
      }
    } catch (error: any) {
      console.error('Login error:', error)
      throw new Error(error.response?.data?.message || error.message || '로그인에 실패했습니다.')
    }
  }

  const signup = async (name: string, email: string, password: string) => {
    try {
      const response = await authApi.signup({ email, password, name })

      if (response.success) {
        // 토큰 저장
        authApi.saveTokens(response.data.accessToken, response.data.refreshToken)

        // 사용자 정보 저장
        const userData: User = {
          email: response.data.email,
          name: response.data.name,
        }
        authApi.saveUser(userData.email, userData.name)
        setUser(userData)
      } else {
        throw new Error(response.message || '회원가입에 실패했습니다.')
      }
    } catch (error: any) {
      console.error('Signup error:', error)
      throw new Error(error.response?.data?.message || error.message || '회원가입에 실패했습니다.')
    }
  }

  const logout = () => {
    authApi.logout()
    setUser(null)
  }

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates }
      setUser(updatedUser)
      authApi.saveUser(updatedUser.email, updatedUser.name)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
