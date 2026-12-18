import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const c = (v: string) => `hsl(var(--${v}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem" }, screens: { "2xl": "1200px" } },
    extend: {
      colors: {
        background: c("background"),
        foreground: c("foreground"),
        card: c("card"),
        muted: c("muted"),
        "muted-foreground": c("muted-foreground"),
        border: c("border"),
        ring: c("ring"),
        ink: c("ink"),
        primary: { DEFAULT: c("primary"), foreground: c("primary-foreground") },
      },
      fontFamily: {
        // SF Pro renders on Apple devices; Inter is the cross-platform fallback.
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', '"SF Pro Display"', "var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', "var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [animate],
};
export default config;
