import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0F",
        surface: "#12121A",
        surfaceHover: "#1A1A26",
        border: "#2A2A3C",
        accent: {
          orange: "#FF6B35",
          pink: "#EC4899",
          purple: "#8B5CF6",
          blue: "#3B82F6",
          emerald: "#10B981"
        }
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "sunrise-gradient": "linear-gradient(135deg, #FF6B35 0%, #EC4899 50%, #8B5CF6 100%)",
        "card-gradient": "linear-gradient(180deg, rgba(255, 107, 53, 0.08) 0%, rgba(139, 92, 246, 0.03) 100%)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 15px rgba(255, 107, 53, 0.3)" },
          "100%": { boxShadow: "0 0 30px rgba(139, 92, 246, 0.6)" },
        }
      }
    },
  },
  plugins: [],
};
export default config;
