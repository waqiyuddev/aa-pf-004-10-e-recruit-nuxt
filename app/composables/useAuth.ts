import type { User, LoginCredentials, SignupCredentials, AuthResponse, AuthProvider } from '~/types/auth'

export const useAuth = () => {
  const user = useState<User | null>('user', () => null)
  const isAuthenticated = computed(() => !!user.value)
  const isLoading = ref(false)

  const login = async (credentials: LoginCredentials): Promise<AuthResponse | null> => {
    isLoading.value = true
    try {
      // TODO: Implement actual API call
      // const response = await $fetch<AuthResponse>('/api/auth/login', {
      //   method: 'POST',
      //   body: credentials
      // })

      // Mock response for now
      const mockUser: User = {
        id: '1',
        name: 'John Doe',
        email: credentials.email,
        createdAt: new Date(),
        updatedAt: new Date()
      }

      const mockResponse: AuthResponse = {
        user: mockUser,
        token: 'mock-token'
      }

      user.value = mockUser
      return mockResponse
    } catch (error) {
      console.error('Login error:', error)
      return null
    } finally {
      isLoading.value = false
    }
  }

  const signup = async (credentials: SignupCredentials): Promise<AuthResponse | null> => {
    isLoading.value = true
    try {
      // TODO: Implement actual API call
      // const response = await $fetch<AuthResponse>('/api/auth/signup', {
      //   method: 'POST',
      //   body: credentials
      // })

      // Mock response for now
      const mockUser: User = {
        id: '1',
        name: credentials.name,
        email: credentials.email,
        createdAt: new Date(),
        updatedAt: new Date()
      }

      const mockResponse: AuthResponse = {
        user: mockUser,
        token: 'mock-token'
      }

      user.value = mockUser
      return mockResponse
    } catch (error) {
      console.error('Signup error:', error)
      return null
    } finally {
      isLoading.value = false
    }
  }

  const logout = (): void => {
    user.value = null
    navigateTo('/login')
  }

  const socialAuth = async (provider: AuthProvider): Promise<void> => {
    isLoading.value = true
    try {
      // TODO: Implement social authentication
      console.log(`Authenticating with ${provider}`)
      // Redirect to OAuth provider
    } catch (error) {
      console.error('Social auth error:', error)
    } finally {
      isLoading.value = false
    }
  }

  return {
    user: readonly(user),
    isAuthenticated,
    isLoading: readonly(isLoading),
    login,
    signup,
    logout,
    socialAuth
  }
}
