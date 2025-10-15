/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

/*module.exports = {
  content: [
    "./index.html",
    "./js/**//*.js",
    "./partials/**//*.html"
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        elev: "var(--elev)",
        surface: "var(--surface)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        accent: "var(--accent)",
        line: "var(--line)"
      },
      boxShadow: {
        soft: "var(--shadow-soft)"
      },
      borderRadius: {
        xl: "14px"
      }
    }
  },
  plugins: []
}*/
