/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
  ],
  theme: {
    extend: {
      fontFamily: {
        handwriting: ['"Dancing Script"', 'cursive'],
        sans: ['"Quicksand"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
