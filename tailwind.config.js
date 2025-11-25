/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Map CSS variables to Tailwind color names
        primary: 'var(--primary)',
        card: 'var(--card)',
        nav: 'var(--nav)',
        input: 'var(--input-bg)',
        text: 'var(--text)',
        bg: 'var(--bg)',
      },
    },
  },
  plugins: [],
}
