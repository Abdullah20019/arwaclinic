import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        clinic: {
          sky: "#EAF6FF",
          blue: "#2A8AD3",
          ocean: "#1D4F91",
          silver: "#C9D4E3",
          slate: "#5E6F85",
          ink: "#0E1E2F",
          cloud: "#F7FBFF",
        },
      },
      boxShadow: {
        card: "0 14px 40px -26px rgba(14, 30, 47, 0.35)",
      },
      backgroundImage: {
        "clinic-gradient":
          "linear-gradient(140deg, rgba(234,246,255,0.82), rgba(255,255,255,0.98) 45%, rgba(201,212,227,0.45))",
      },
    },
  },
  plugins: [],
};
export default config;
