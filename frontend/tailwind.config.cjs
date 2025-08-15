/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        interBold: ["InterBold", "sans-serif"],
        interMedium: ["InterMedium", "sans-serif"],
        sfBold: ["SFProBold", "sans-serif"],
        sfRegular: ["SFProRegular", "sans-serif"],
      },
    },
  },
  plugins: [],
};
