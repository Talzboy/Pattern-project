/** @type {import('tailwindcss').Config} */
import forms from '@tailwindcss/forms'

export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: '#6366F1',
        accent: '#8B5CF6',
        success: '#34D399',
        surface: {
          DEFAULT: '#1A1A2E',
          light: '#FFFFFF',
        },
        text: {
          DEFAULT: '#F1F0FF',
          muted: '#94A3B8',
        },
      },
      boxShadow: {
        'glass': '0 20px 80px rgba(15, 15, 19, 0.35)',
        'soft': '0 10px 30px rgba(15, 15, 19, 0.25)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 50%, #22D3EE 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.08))',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.5s infinite',
        'fade-in-up': 'fadeInUp 0.8s ease both',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-500px 0' },
          '100%': { backgroundPosition: '500px 0' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [forms],
}
