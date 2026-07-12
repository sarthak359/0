import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101014",
        graphite: "#24262d",
        court: "#f6f5f0",
        volt: "#b8ff2c",
        metal: "#d8d2c2",
        signal: "#ff4f38",
      },
      boxShadow: {
        premium: "0 22px 70px rgba(16, 16, 20, 0.12)",
        lift: "0 18px 45px rgba(16, 16, 20, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
