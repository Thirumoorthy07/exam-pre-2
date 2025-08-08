/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'sans-serif'],
      },
      colors: {
        'off-white': '#F8F9FA',
        'dark-gray': '#2D3748',
        'vibrant-orange': '#F97316',
        'white': '#FFFFFF',
        'light-gray': '#718096',
        // Adding dark mode specific colors if needed, or ensuring existing ones are compatible
        'gray': {
          800: '#2D3748', // Dark background for dark mode
          900: '#1A202C', // Even darker background
          950: '#0D1117', // For shadows in dark mode
        },
        'red': {
          900: '#7B0000', // Darker red for dark mode errors
          200: '#FECACA', // Lighter red for dark mode error text
        },
        'green': {
          900: '#065F46', // Darker green for dark mode success
          200: '#BBF7D0', // Lighter green for dark mode success text
        },
      },
    },
  },
  plugins: [],
};