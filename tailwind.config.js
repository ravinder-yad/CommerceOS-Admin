/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        admin: {
          bg: 'rgb(var(--admin-bg) / <alpha-value>)',
          card: 'rgb(var(--admin-card) / <alpha-value>)',
          hover: 'rgb(var(--admin-hover) / <alpha-value>)',
          border: 'rgb(var(--admin-border) / <alpha-value>)',
          primary: 'rgb(var(--admin-primary) / <alpha-value>)',
          text: 'rgb(var(--admin-text) / <alpha-value>)',
          muted: 'rgb(var(--admin-muted) / <alpha-value>)',
        }
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
      }
    },
  },
  plugins: [],
}
