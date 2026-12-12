import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: {
      deep: "#102F32",
      deep2: "#183556",
      teal: "#176B68",
      mint: "#A9D3C9",
      mist: "#E8F0ED",
      paper: "#F5F7F4",
      ink: "#183556",
      muted: "#657978",
      line: "#D8E2DE"
    },
    fontFamily: { sans: ["var(--font-manrope)"], display: ["var(--font-manrope)"] },
    boxShadow: { card: "0 18px 60px rgba(9,47,50,.09)" },
    borderRadius: { '4xl': '2rem' }
  }},
  plugins: []
};
export default config;
