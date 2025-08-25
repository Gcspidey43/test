import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        emerald: {
          500: "var(--emerald-500)",
        },
        mint: {
          100: "var(--mint-100)",
        },
        charcoal: {
          900: "var(--charcoal-900)",
        },
      },
      fontFamily: {
        montserrat: ["var(--font-montserrat)"],
        poppins: ["var(--font-poppins)"],
        sans: ["var(--font-poppins)"],
        serif: ["Georgia", "serif"],
        mono: ["Menlo", "monospace"],
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delay": "float 6s ease-in-out infinite 2s",
        glow: "glow 2s ease-in-out infinite alternate",
        "rotate-slow": "rotate-slow 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { 
            transform: "translateY(0px) rotate(0deg)" 
          },
          "50%": { 
            transform: "translateY(-20px) rotate(5deg)" 
          },
        },
        glow: {
          "0%": { 
            boxShadow: "0 0 20px rgba(34, 197, 94, 0.3)" 
          },
          "100%": { 
            boxShadow: "0 0 30px rgba(34, 197, 94, 0.6)" 
          },
        },
        "rotate-slow": {
          from: { 
            transform: "rotate(0deg)" 
          },
          to: { 
            transform: "rotate(360deg)" 
          },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
