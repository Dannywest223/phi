/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,jsx}"],
    theme: {
      extend: {
        colors: {
          primary: { DEFAULT: "#0B5E3B", dark: "#08432A", light: "#1A7A52" },
          accent: { DEFAULT: "#D4A017" },
        },
        fontFamily: {
          sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        },
      },
    },
    plugins: [],
  };