/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sos: {
          navy: "#002747",
          dark: "#001B30",
          cyan: "#00E0FF",
          blue: "#1A3B54",
          red: "#E53935",
          accent: "#74D7FF",
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 224, 255, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 224, 255, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}
