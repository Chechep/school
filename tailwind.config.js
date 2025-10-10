/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#166534", // deep green
        secondary: "#22c55e", // light accent green
      },  
    },
  },
  plugins: [],
}
