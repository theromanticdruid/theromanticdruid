/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        parchment: '#F5F0E8',
        moss: '#4A6741',
        'moss-dark': '#3A5233',
        'moss-light': '#5E7D54',
        bark: '#3E2C1C',
        'bark-light': '#5C4033',
        gold: '#C9A84C',
        'gold-light': '#D4BA6A',
        stone: '#8B8178',
        'stone-light': '#A89F96',
        cream: '#FAF7F2',
      },
      fontFamily: {
        heading: ['Georgia', 'Cambria', 'serif'],
        body: ['Segoe UI', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
