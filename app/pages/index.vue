<template>
  <div class="min-h-screen bg-[#0a0e27] text-white font-sans">
    <!-- Navbar -->
    <nav class="fixed w-full z-50 backdrop-blur-md bg-[#0a0e27]/80 border-b border-white/10">
      <div class="container mx-auto px-6 py-4 flex justify-between items-center">
        <NuxtLink to="/" class="flex items-center space-x-2">
          <div class="w-8 h-8 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-lg"></div>
          <span class="text-xl font-bold tracking-tight">e-Lelong Nuxt</span>
        </NuxtLink>
        <div class="hidden md:flex space-x-8 text-sm font-medium text-gray-300">
          <button class="hover:text-white transition-colors">Solutions</button>
          <button class="hover:text-white transition-colors">Pricing</button>
          <button class="hover:text-white transition-colors">Resources</button>
        </div>
        <div class="flex items-center space-x-4">
          <NuxtLink to="/login" class="text-sm font-medium hover:text-white text-gray-300 transition-colors">
            Log in
          </NuxtLink>
          <NuxtLink to="/signup" class="bg-emerald-500 hover:bg-emerald-400 text-white px-5 py-2 rounded-lg font-bold text-sm transition-all">
            Start free trial
          </NuxtLink>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="relative pt-32 pb-20 overflow-hidden">
      <!-- Gradient Orbs -->
      <div class="absolute top-20 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[128px] pointer-events-none"></div>
      <div class="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[128px] pointer-events-none"></div>

      <div class="container mx-auto px-6 relative z-10 text-center">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-400 mb-8 hover:bg-emerald-500/20 transition-colors cursor-pointer">
          <span class="relative flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>
          New: AI-Powered Auctions
        </div>

        <h1 class="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
          The future of <br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">e-auction commerce</span>
        </h1>

        <p class="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Join the world's fastest-growing auction platform. Built with Nuxt, powered by community. Secure, fast, and scalable.
        </p>

        <div class="flex flex-col sm:flex-row justify-center items-center gap-4">
          <NuxtLink to="/signup" class="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-lg transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 text-lg text-center">
            Start Free Trial
          </NuxtLink>
          <button class="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium rounded-lg transition-all text-lg backdrop-blur-sm">
            Watch Demo
          </button>
        </div>

        <!-- Dashboard Preview -->
        <div class="mt-20 relative mx-auto max-w-5xl">
          <div class="absolute -inset-1 bg-gradient-to-b from-emerald-500/20 to-transparent rounded-2xl blur-lg opacity-50"></div>
          <div class="relative bg-[#1a1f3a] border border-white/10 rounded-xl overflow-hidden shadow-2xl aspect-[16/9] flex items-center justify-center group">
            <div class="text-center">
              <p class="text-gray-500 text-sm mb-2">Simulated Dashboard View</p>
              <div class="w-24 h-24 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin mx-auto"></div>
            </div>
            <!-- Decorative UI Elements -->
            <div class="absolute top-0 left-0 w-full h-8 bg-black/50 border-b border-white/5 flex items-center px-4 gap-2">
              <div class="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div class="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div class="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Grid -->
    <section class="py-24 bg-black/20">
      <div class="container mx-auto px-6">
        <div class="grid md:grid-cols-3 gap-8">
          <!-- Feature 1 -->
          <div class="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-all group hover:bg-white/[0.07]">
            <div class="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-emerald-500/20 transition-colors">
              <span class="text-2xl">⚡</span>
            </div>
            <h3 class="text-xl font-bold mb-3 text-white">Lightning Fast</h3>
            <p class="text-gray-400">Powered by Nuxt server-side rendering for instant page loads and SEO dominance.</p>
          </div>

          <!-- Feature 2 -->
          <div class="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-all group hover:bg-white/[0.07]">
            <div class="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-cyan-500/20 transition-colors">
              <span class="text-2xl">🛡️</span>
            </div>
            <h3 class="text-xl font-bold mb-3 text-white">Bank-Grade Security</h3>
            <p class="text-gray-400">Enterprise-level protection for every transaction. Built-in fraud detection.</p>
          </div>

          <!-- Feature 3 -->
          <div class="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all group hover:bg-white/[0.07]">
            <div class="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors">
              <span class="text-2xl">🌍</span>
            </div>
            <h3 class="text-xl font-bold mb-3 text-white">Global Reach</h3>
            <p class="text-gray-400">Sell to anyone, anywhere. Multi-currency and multi-language support out of the box.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-24 bg-[#0a0e27]">
      <div class="container mx-auto px-6">
        <div class="max-w-6xl mx-auto text-center">
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6">
            Trusted by thousands worldwide
          </h2>
          <p class="text-xl text-gray-400 mb-16 max-w-3xl mx-auto">
            Join the growing community of successful auction businesses
          </p>

          <div class="grid md:grid-cols-3 gap-12">
            <div>
              <div class="text-5xl font-bold text-emerald-400 mb-3">99.9%</div>
              <p class="text-lg text-gray-400">Platform uptime over the last 12 months</p>
            </div>
            <div>
              <div class="text-5xl font-bold text-cyan-400 mb-3">50K+</div>
              <p class="text-lg text-gray-400">Active auctions running daily</p>
            </div>
            <div>
              <div class="text-5xl font-bold text-purple-400 mb-3">$2M+</div>
              <p class="text-lg text-gray-400">Total transaction volume processed</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-24 bg-gradient-to-b from-emerald-500/10 to-transparent">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to start your auction business?
          </h2>
          <p class="text-xl text-gray-400 mb-10">
            Join thousands of successful sellers on our platform today
          </p>
          <div class="flex flex-col sm:flex-row justify-center items-center gap-4">
            <NuxtLink to="/signup" class="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-lg transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 text-lg text-center">
              Start Free Trial
            </NuxtLink>
            <button class="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium rounded-lg transition-all text-lg backdrop-blur-sm">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-black/30 border-t border-white/10 text-white py-16">
      <div class="container mx-auto px-6">
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <!-- Column 1 -->
          <div>
            <h4 class="font-semibold mb-4">Product</h4>
            <ul class="space-y-2 text-sm text-gray-400">
              <li><a href="#" class="hover:text-emerald-400 transition-colors">Features</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">Pricing</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">Security</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">Roadmap</a></li>
            </ul>
          </div>
          <!-- Column 2 -->
          <div>
            <h4 class="font-semibold mb-4">Resources</h4>
            <ul class="space-y-2 text-sm text-gray-400">
              <li><a href="#" class="hover:text-emerald-400 transition-colors">Documentation</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">API Reference</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">Blog</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">Community</a></li>
            </ul>
          </div>
          <!-- Column 3 -->
          <div>
            <h4 class="font-semibold mb-4">Company</h4>
            <ul class="space-y-2 text-sm text-gray-400">
              <li><a href="#" class="hover:text-emerald-400 transition-colors">About</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">Careers</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">Contact</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">Partners</a></li>
            </ul>
          </div>
          <!-- Column 4 -->
          <div>
            <h4 class="font-semibold mb-4">Legal</h4>
            <ul class="space-y-2 text-sm text-gray-400">
              <li><a href="#" class="hover:text-emerald-400 transition-colors">Privacy</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">Terms</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">Cookies</a></li>
              <li><a href="#" class="hover:text-emerald-400 transition-colors">Licenses</a></li>
            </ul>
          </div>
        </div>

        <div class="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p class="text-sm text-gray-400">© 2026 e-Lelong Nuxt. All rights reserved.</p>
          <div class="flex gap-6">
            <a href="#" class="text-gray-400 hover:text-emerald-400 transition-colors">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="#" class="text-gray-400 hover:text-emerald-400 transition-colors">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
            <a href="#" class="text-gray-400 hover:text-emerald-400 transition-colors">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'e-Lelong Nuxt - The Future of Auctions',
  meta: [
    { name: 'description', content: 'Join the world\'s fastest-growing auction platform. Built with Nuxt, powered by community. Secure, fast, and scalable.' }
  ]
})
</script>
