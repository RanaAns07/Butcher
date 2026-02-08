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
                primary: {
                    DEFAULT: "var(--primary-red)",
                    dark: "#A60D0D",
                    light: "#D41515",
                },
                secondary: {
                    DEFAULT: "var(--secondary-black)",
                    light: "#2D2D2D",
                },
                background: "var(--background)",
                foreground: "var(--foreground)",
                border: "var(--border)",
                muted: "var(--muted)",
            },
            fontFamily: {
                sans: ["var(--font-inter)", "var(--font-plus-jakarta)", "system-ui", "sans-serif"],
            },
            animation: {
                "fade-in": "fadeIn 0.3s ease-in-out",
                "slide-down": "slideDown 0.2s ease-out",
                "scale-in": "scaleIn 0.2s ease-out",
                "shimmer": "shimmer 2s infinite",
                "slide-in-right": "slideInRight 0.3s ease-out",
            },
            keyframes: {
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                slideDown: {
                    "0%": { transform: "translateY(-10px)", opacity: "0" },
                    "100%": { transform: "translateY(0)", opacity: "1" },
                },
                scaleIn: {
                    "0%": { transform: "scale(0.95)", opacity: "0" },
                    "100%": { transform: "scale(1)", opacity: "1" },
                },
                shimmer: {
                    "0%": { transform: "translateX(-100%)" },
                    "100%": { transform: "translateX(100%)" },
                },
                slideInRight: {
                    "0%": { transform: "translateX(100%)" },
                    "100%": { transform: "translateX(0)" },
                },
            },
        },
    },
    plugins: [],
};

export default config;
