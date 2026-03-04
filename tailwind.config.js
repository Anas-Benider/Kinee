/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#bae0fd',
          300: '#7cc8fb',
          400: '#36aaf5',
          500: '#0c8ee6',
          600: '#0070c4',
          700: '#01599f',
          800: '#064b83',
          900: '#0b3f6c',
          950: '#082848',
        },
        secondary: {
          50: '#f5f7fa',
          100: '#eaeef4',
          200: '#d0dbe7',
          300: '#a7bdd3',
          400: '#789aba',
          500: '#577ea2',
          600: '#446587',
          700: '#38526e',
          800: '#31465c',
          900: '#2c3d4f',
          950: '#1d2835',
        },
        kinee: {
          blue: '#1e4a7a',
          lightblue: '#4a90c2',
          navy: '#0d2b4a',
          gray: '#f5f7fa',
          lightgray: '#e8edf2',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #e8edf2 0%, #f5f7fa 50%, #dce5ed 100%)',
      },
    },
  },
  plugins: [],
}
