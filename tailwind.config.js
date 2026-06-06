/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                'binance-gold': '#F3BA2F',
                'binance-dark': '#0B0E11',
                'binance-card': '#1E2329',
                'usdt-green': '#26A17B',
                'usdt-dark-green': '#1B7F63',
                'usdt-light': '#E8FFF7',
                'shared-white': '#FFFFFF',
                'shared-black': '#111111',
                'shared-gray-100': '#F5F5F5',
                'shared-gray-200': '#EEEEEE',
                'shared-gray-600': '#666666',
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'sans-serif'],
                space: ['var(--font-space)', 'sans-serif'],
            },
            boxShadow: {
                'binance-glow': '0 0 30px rgba(243, 186, 47, 0.25)',
                'usdt-glow': '0 0 40px rgba(38, 161, 123, 0.35)',
            }
        },
    },
    plugins: [],
};
