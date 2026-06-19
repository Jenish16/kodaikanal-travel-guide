/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#1f4d3a",
        moss: "#6d8b53",
        fern: "#dfe8d1",
        mist: "#edf2ef",
        cloud: "#f7f8f4",
        amber: "#c08a37",
        bark: "#3b3028"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(31, 77, 58, 0.12)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
