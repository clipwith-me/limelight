import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        royal: {
          50: "#eef2fb",
          100: "#d7e0f4",
          200: "#b0c1e9",
          300: "#88a2dd",
          400: "#5a7bcc",
          500: "#2f57b0",
          600: "#1f3f8f",
          700: "#193572",
          800: "#152c5c",
          900: "#101f42",
          950: "#0a1530",
        },
        teal: {
          50: "#eefbf9",
          100: "#d3f4ee",
          200: "#a4e8dd",
          300: "#6fd7c8",
          400: "#3cbfae",
          500: "#1fa393",
          600: "#158377",
          700: "#136960",
          800: "#12544d",
          900: "#124541",
          950: "#052926",
        },
        charcoal: {
          DEFAULT: "#1c2230",
          light: "#3a4356",
        },
        gold: {
          DEFAULT: "#c9a13b",
          light: "#e2c368",
          dark: "#9c7a24",
        },
        success: {
          DEFAULT: "#1f9d55",
        },
        surface: {
          DEFAULT: "#ffffff",
          muted: "#f7f8fb",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        display: ["var(--font-poppins)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "1.25rem",
        "2xl": "1.75rem",
        "3xl": "2.5rem",
      },
      boxShadow: {
        premium: "0 20px 60px -15px rgba(16, 31, 66, 0.35)",
        "premium-lg": "0 30px 90px -20px rgba(16, 31, 66, 0.45)",
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 20px 60px -15px rgba(31,163,147,0.35)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out",
        float: "float 6s ease-in-out infinite",
      },
      backgroundImage: {
        "royal-gradient": "linear-gradient(135deg, #101f42 0%, #1f3f8f 45%, #1fa393 100%)",
        "royal-radial": "radial-gradient(circle at top right, rgba(31,163,147,0.25), transparent 60%)",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
