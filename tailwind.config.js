/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/index.html', './app/src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        terracotta: '#b65c45',
        sand: '#e8d9bd',
        plum: '#5f355d',
      },
    },
  },
  plugins: [],
};
