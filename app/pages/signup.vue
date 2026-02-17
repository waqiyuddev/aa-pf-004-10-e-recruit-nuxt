<template>
  <div class="min-h-screen bg-[#0a0e27] text-white font-sans flex items-center justify-center px-6 py-12">
    <!-- Background Orbs -->
    <div class="absolute top-20 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[128px] pointer-events-none"></div>
    <div class="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[128px] pointer-events-none"></div>

    <div class="w-full max-w-md relative z-10">
      <!-- Logo and Back Button -->
      <div class="text-center mb-8">
        <NuxtLink to="/" class="inline-flex items-center gap-2 mb-6 text-gray-400 hover:text-white transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
          Back to home
        </NuxtLink>
        <div class="flex items-center justify-center gap-2 mb-4">
          <div class="w-10 h-10 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-lg"></div>
          <span class="text-2xl font-bold">e-Lelong Nuxt</span>
        </div>
        <h1 class="text-3xl font-bold mb-2">Create your account</h1>
        <p class="text-gray-400">Start your auction journey today</p>
      </div>

      <!-- Signup Form -->
      <div class="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
        <form @submit.prevent="handleSignup">
          <!-- Full Name Field -->
          <div class="mb-6">
            <label for="name" class="block text-sm font-medium text-gray-300 mb-2">
              Full name
            </label>
            <input
              id="name"
              v-model="formData.name"
              type="text"
              required
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="John Doe"
            />
          </div>

          <!-- Email Field -->
          <div class="mb-6">
            <label for="email" class="block text-sm font-medium text-gray-300 mb-2">
              Email address
            </label>
            <input
              id="email"
              v-model="formData.email"
              type="email"
              required
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="you@example.com"
            />
          </div>

          <!-- Password Field -->
          <div class="mb-6">
            <label for="password" class="block text-sm font-medium text-gray-300 mb-2">
              Password
            </label>
            <input
              id="password"
              v-model="formData.password"
              type="password"
              required
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="••••••••"
            />
            <p class="mt-2 text-xs text-gray-400">Must be at least 8 characters</p>
          </div>

          <!-- Confirm Password Field -->
          <div class="mb-6">
            <label for="confirmPassword" class="block text-sm font-medium text-gray-300 mb-2">
              Confirm password
            </label>
            <input
              id="confirmPassword"
              v-model="formData.confirmPassword"
              type="password"
              required
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="••••••••"
            />
          </div>

          <!-- Terms and Conditions -->
          <div class="flex items-start mb-6">
            <input
              id="terms"
              v-model="formData.acceptTerms"
              type="checkbox"
              required
              class="w-4 h-4 mt-1 bg-white/5 border-white/10 rounded text-emerald-500 focus:ring-emerald-500 focus:ring-offset-0"
            />
            <label for="terms" class="ml-2 text-sm text-gray-300">
              I agree to the
              <a href="#" class="text-emerald-400 hover:text-emerald-300">Terms of Service</a>
              and
              <a href="#" class="text-emerald-400 hover:text-emerald-300">Privacy Policy</a>
            </label>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            class="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-lg transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40"
          >
            Create account
          </button>
        </form>

        <!-- Divider -->
        <div class="relative my-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-white/10"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-white/5 text-gray-400">Or continue with</span>
          </div>
        </div>

        <!-- Social Signup Buttons -->
        <div class="grid grid-cols-2 gap-4 mb-6">
          <button
            type="button"
            class="flex items-center justify-center gap-2 px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/>
            </svg>
            Google
          </button>
          <button
            type="button"
            class="flex items-center justify-center gap-2 px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </button>
        </div>
      </div>

      <!-- Login Link -->
      <p class="text-center text-gray-400 mt-6">
        Already have an account?
        <NuxtLink to="/login" class="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">
          Log in
        </NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SignupCredentials } from '~/types/auth'
import { validateEmail, validatePassword, validateName, validatePasswordMatch } from '~/utils/validation'

const formData = ref<SignupCredentials>({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false
})

const { signup, isLoading } = useAuth()

const handleSignup = async (): Promise<void> => {
  // Validate name
  const nameValidation = validateName(formData.value.name)
  if (!nameValidation.valid) {
    alert(nameValidation.message)
    return
  }

  // Validate email
  const emailValidation = validateEmail(formData.value.email)
  if (!emailValidation.valid) {
    alert(emailValidation.message)
    return
  }

  // Validate password
  const passwordValidation = validatePassword(formData.value.password)
  if (!passwordValidation.valid) {
    alert(passwordValidation.message)
    return
  }

  // Validate passwords match
  const passwordMatchValidation = validatePasswordMatch(formData.value.password, formData.value.confirmPassword)
  if (!passwordMatchValidation.valid) {
    alert(passwordMatchValidation.message)
    return
  }

  // Validate terms acceptance
  if (!formData.value.acceptTerms) {
    alert('You must accept the Terms of Service and Privacy Policy')
    return
  }

  // Attempt signup
  const response = await signup(formData.value)

  if (response) {
    console.log('Signup successful:', response)
    navigateTo('/')
  } else {
    alert('Signup failed. Please try again.')
  }
}

useHead({
  title: 'Sign up - e-Lelong Nuxt',
  meta: [
    { name: 'description', content: 'Create your e-Lelong Nuxt account' }
  ]
})
</script>
