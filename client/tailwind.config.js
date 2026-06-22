/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: { 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9' },
        accent: { 400: '#38bdf8', 500: '#0ea5e9', 600: '#0284c7' },
        surface: { 50: '#1a1a2e', 100: '#16213e', 200: '#0f3460', 800: '#0a0a1a', 900: '#030014' }
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      animation: {
        'aurora': 'aurora 60s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        aurora: {
          from: { backgroundPosition: '50% 50%, 50% 50%' },
          to: { backgroundPosition: '350% 50%, 350% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 15px 5px rgba(124, 58, 237, 0.2)' },
          '100%': { boxShadow: '0 0 30px 10px rgba(124, 58, 237, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}
