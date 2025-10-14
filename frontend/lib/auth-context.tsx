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

    // 로그아웃 이벤트 리스너 등록 (토큰 만료 시 자동 로그아웃)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'accessToken' && e.newValue === null) {
        // accessToken이 삭제되면 자동 로그아웃
        setUser(null)
      }
    }

    // 다른 탭에서 로그아웃 시 동기화
    window.addEventListener('storage', handleStorageChange)

    // 현재 탭에서도 토큰 변경 감지
    const checkAuth = setInterval(() => {
      const token = authApi.getAccessToken()
      const storedUser = authApi.getUser()

      if (!token && user) {
        // 토큰이 없는데 user 상태가 있으면 로그아웃
        setUser(null)
      } else if (token && !user && storedUser) {
        // 토큰은 있는데 user 상태가 없으면 복원
        setUser(storedUser)
      }
    }, 1000) // 1초마다 체크

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      clearInterval(checkAuth)
    }
  }, [user])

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

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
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
