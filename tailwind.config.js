/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F7F7F5',
        primary: '#345B45',
        secondary: '#759BA6',
        ink: '#202124',
        accent: '#D7A86E',
      },
    },
  },
  plugins: [],
}
