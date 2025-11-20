/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './apps/web/**/*.{ts,tsx}',
    './apps/mobile/**/*.{ts,tsx}',
    './packages/ui/**/*.{ts,tsx}',
    './packages/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: { primary: { DEFAULT: '#2563eb', 600: '#2563eb' } },
      borderRadius: { '2xl': '1rem' },
    },
  },
  plugins: [],
};
