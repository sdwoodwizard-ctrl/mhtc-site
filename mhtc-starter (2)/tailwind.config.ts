import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx,mdx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        mhtc: {
          ink: "#0F172A",   // charcoal
          deep: "#0A2540",  // navy
          sand: "#E9E4DB",  // warm sand
          foam: "#5EEAD4",  // soft ocean teal
          sun: "#F5C26B"   // golden accent
        }
      }
    }
  },
  plugins: []
};
export default config;
