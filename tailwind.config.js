/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f4f7f4',
          100: '#e3ebe3',
          200: '#c5d9c5',
          300: '#9dbf9d',
          400: '#76a076',
          500: '#568456',
          600: '#426842',
          700: '#365336',
          800: '#2d422d',
          900: '#263726',
        },
        teal: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        },
        coral: {
          50: '#fff5f3',
          100: '#ffece8',
          200: '#ffd6cc',
          300: '#ffb8a3',
          400: '#ff8a66',
          500: '#ff6b4d',
          600: '#e55a43',
          700: '#c94839',
          800: '#a8382f',
          900: '#822725',
        },
        lavender: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
        },
        sand: {
          50: '#fdfbf7',
          100: '#f9f5eb',
          200: '#f1ebd4',
          300: '#e7deb5',
          400: '#dcc68f',
          500: '#d0ad6b',
          600: '#b48e52',
          700: '#947242',
          800: '#7a5d3a',
          900: '#644d33',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'breathe': 'breathe 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.2)' },
        }
      }
    },
  },
  plugins: [],
}
