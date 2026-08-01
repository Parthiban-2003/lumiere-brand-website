/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,jsx}'],
    theme: {
        extend: {
            colors: {
                ink: '#050505',
                gold: '#D4AF37',
                'gold-soft': '#E8C97A',
                glass: 'rgba(255,255,255,0.08)',
            },
            fontFamily: {
                display: ['"Playfair Display"', 'serif'],
                sans: ['"Inter"', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                gold: '0 0 40px rgba(212,175,55,0.25)',
                premium: '0 30px 80px -20px rgba(0,0,0,0.6)',
            },
            animation: {
                'float-slow': 'float 8s ease-in-out infinite',
                shimmer: 'shimmer 2.5s linear infinite',
            },
            keyframes: {
                float: {
                    '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
                    '50%': { transform: 'translateY(-18px) rotate(1deg)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
            },
        },
    },
    plugins: [],
};