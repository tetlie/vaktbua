/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    fontFamily: {
      sans: ["Helvetica", "Arial", "sans-serif"],
      serif: ["Times New Roman", "Times", "serif"],
    },
    extend: {
      spacing: {
        section: "clamp(1.25rem, 4vw - 0.75rem, 2.5rem)",
      },
      aspectRatio: {
        "3/2": "3 / 2",
        "2/3": "2 / 3",
      },
      colors: {
        black: "#000",
        white: "white",

        gray: "#D9D9D9",
      },
      animation: {
        "spin-slow": "spin 6s linear infinite",
      },
    },
  },
  future: {
    hoverOnlyWhenSupported: true,
  },
  plugins: [],
};
