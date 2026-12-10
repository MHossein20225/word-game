/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      backgroundImage: {
        'rgb-soft': 'linear-gradient(125deg, #f1eafa 0%, #eaf0fc 28%, #e8f6f7 52%, #faedf3 78%, #f1eafa 100%)',
      },
      keyframes: {
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        'gradient-shift': 'gradient-shift 24s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
