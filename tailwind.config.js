/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FFD600',
          dark: '#F5C200',
          light: '#FFE033',
        },
        accent: {
          DEFAULT: '#FF5733',
          blue: '#2196F3',
          pink: '#FF6B9D',
          green: '#26A541',
          orange: '#FF8C00',
          purple: '#7C3AED',
        },
        shop: {
          yellow: '#FFD600',
          blue: '#4FC3F7',
          pink: '#FFB3C6',
          mint: '#B2DFDB',
          lavender: '#C5CAE9',
          peach: '#FFCCBC',
          bg: '#F5F6FA',
          dark: '#1A1A2E',
        }
      },
      fontFamily: {
        sans: ['Nunito', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px rgba(0,0,0,0.08)',
        nav: '0 2px 12px rgba(0,0,0,0.1)',
        lg: '0 8px 30px rgba(0,0,0,0.12)',
        yellow: '0 4px 20px rgba(255,214,0,0.4)',
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease',
        'slide-up': 'slideUp 0.4s ease',
        'bounce-slow': 'bounce 2s infinite',
        'pulse-skeleton': 'skeleton 1.5s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        slideUp: { '0%': { transform: 'translateY(30px)', opacity: 0 }, '100%': { transform: 'translateY(0)', opacity: 1 } },
        skeleton: { '0%, 100%': { opacity: 1 }, '50%': { opacity: 0.4 } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
      }
    },
  },
  plugins: [],
}
