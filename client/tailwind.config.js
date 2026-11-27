/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bloom: {
          'dusty-rose': '#D9B6BD',
          'mauve': '#B994A8',
          'lavender': '#C9BEDB',
          'cream': '#F5E9E3',
          'ivory': '#F8F4EF',
          'plum': '#5C4658',
          'brown': '#79645B',
          'cocoa': '#9A8177',
          'rose-text': '#876A73',
          'warm-white': '#FFFCF9',
          'rose-border': '#E8D7DA',
          'lavender-bg': '#F1EDF6',
        },
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out',
        'fade-up': 'fadeUp 0.8s ease-out',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
