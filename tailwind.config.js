/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'theme-primary': '#5D56F1',
        'theme-dark': '#15161B',
        'theme-light': '#ffffff',
      },
      fontFamily: {
        bbh: ['"BBH Sans Hegarty"', 'sans-serif'],
        'special-gothic': ['"Special Gothic"', 'sans-serif'],
      },
      spacing: {
        '20': '0.44rem',
        '80': '5.06rem',
      },
      screens: {
        'sm': '480px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
      // --- Marquee Animation Added Here ---
      keyframes: {
        marquee: {
          // Starts the content fully to the right (100% of its width)
          '0%': { transform: 'translateX(100%)' }, 
          // Ends the content fully to the left (minus 100% of its width)
          '100%': { transform: 'translateX(-100%)' },
        },
      },
      animation: {
        marquee: 'marquee 15s linear infinite', 
      },
      // ------------------------------------
    },
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '2rem',
        lg: '4rem',
        xl: '5rem',
        '2xl': '6rem',
      },
    },
  },
  plugins: [],
}