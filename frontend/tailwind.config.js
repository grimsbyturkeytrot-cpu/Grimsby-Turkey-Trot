/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['Outfit', 'sans-serif'],
        accent: ['Caveat', 'cursive'],
      },
      colors: {
        cream: { DEFAULT: '#F4F1EA', 100: '#F4F1EA', 200: '#E8E2D5' },
        ink: { DEFAULT: '#2C2421', soft: '#5C4E46' },
        terracotta: '#C75D3A',
        sienna: '#9C3F24',
        ochre: '#D68C3C',
        forest: '#2F4F3D',
      },
      boxShadow: {
        warm: '0 8px 32px rgba(44,36,33,0.06)',
        'warm-lg': '0 24px 64px rgba(44,36,33,0.12)',
      },
      keyframes: {
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
