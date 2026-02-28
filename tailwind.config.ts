import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Lingova Premium Brand Colors
        primary: {
          DEFAULT: '#0F1E3D', // Ultra Premium Navy
          50: '#F5F7FA',
          100: '#EEF2F8', // Hero Background
          200: '#C4D5EB',
          300: '#A6C1E0',
          400: '#89ADD6',
          500: '#6B98CC',
          600: '#4E84C2',
          700: '#316FB8',
          800: '#135AAE',
          900: '#0F1E3D', // Deep Navy
          950: '#061121',
        },

        gray: {
          soft: '#5F6B7A', // Soft Gray
        },
        accent: {
          DEFAULT: '#1E63CC', // Classic "Trust" Blue (less neon than #2F80ED)
          light: '#4A85E6',
          dark: '#144696',
          glow: '#6EB2FE', // For glowing effects
        },
        surface: {
          light: '#FFFFFF',
          dark: '#0B1E33', // Darker, richer navy
          glass: 'rgba(255, 255, 255, 0.8)', // Slightly less transparent for solidity
          'glass-strong': 'rgba(255, 255, 255, 0.92)',
          'glass-dark': 'rgba(11, 30, 51, 0.85)',
        },
        success: '#10B981', // Emerald (Modern standard)
        warning: '#F59E0B',
        error: '#EF4444',
        'brand-gold': '#D97706', // Gold for awards/premium status
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'], // Modern display font
        arabic: ['Cairo', 'sans-serif'],
      },
      maxWidth: {
        'container': '1280px', // Slightly wider for modern feel
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(15, 42, 68, 0.05)',
        'card': '0 10px 40px -10px rgba(15, 42, 68, 0.08)',
        'elevated': '0 20px 50px -12px rgba(15, 42, 68, 0.15)',
        'glow': '0 0 20px rgba(47, 128, 237, 0.3)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
      },
      backdropBlur: {
        'xs': '2px',
      },
      borderRadius: {
        'soft': '12px',
        'card': '20px', // More modern curve
        'pill': '50px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float-delayed 6s ease-in-out infinite 2s',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
        'fade-in-up': 'fade-in-up 0.8s ease-out forwards',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'float-delayed': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 15px rgba(47, 128, 237, 0.1)' },
          '50%': { boxShadow: '0 0 30px rgba(47, 128, 237, 0.4)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
}

export default config
