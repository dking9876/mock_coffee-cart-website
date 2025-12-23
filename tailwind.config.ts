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
                primary: {
                    900: '#78350f', // Warm Brown Dark
                    DEFAULT: '#92400e', // Warm Brown
                    100: '#fef3c7', // Cream Accent
                },
                secondary: {
                    DEFAULT: '#fb923c', // Vibrant Orange
                },
                pop: {
                    DEFAULT: '#6ee7b7', // Mint Green
                },
                background: '#fffbeb', // Warm off-white
                text: '#292524', // Dark brown
            },
            fontFamily: {
                sans: ['var(--font-heebo)', 'sans-serif'],
            },
        },
    },
    plugins: [],
};
export default config;
