// Authentication related types and interfaces

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  createdAt: Date
  updatedAt: Date
}

export interface LoginCredentials {
  email: string
  password: string
  remember?: boolean
}

export interface SignupCredentials {
  name: string
  email: string
  password: string
  confirmPassword: string
  acceptTerms: boolean
}

export interface AuthResponse {
  user: User
  token: string
  refreshToken?: string
}

export interface AuthError {
  code: string
  message: string
  field?: string
}

export type AuthProvider = 'google' | 'github' | 'facebook'

export interface SocialAuthOptions {
  provider: AuthProvider
  redirectUrl?: string
}
