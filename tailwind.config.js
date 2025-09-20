/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(230 15% 10%)',
        accent: 'hsl(165 80% 45%)',
        primary: 'hsl(240 85% 50%)',
        surface: 'hsl(230 15% 15%)',
        'text-primary': 'hsl(0 0% 95%)',
        'text-secondary': 'hsl(0 0% 70%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0 0% 0% / 0.1)',
        'modal': '0 12px 32px hsla(0 0% 0% / 0.2)',
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px',
      },
      animation: {
        'enter': 'enter 200ms cubic-bezier(0.2, 1.2, 0.4, 1)',
        'standard': 'standard 200ms cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        enter: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        standard: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}