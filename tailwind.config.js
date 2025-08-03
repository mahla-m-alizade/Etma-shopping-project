/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))'
      },
      colors: {
        primary: '#27396B',
        secondary: '#34a6bd'
      },
      boxShadow: {
        card: 'rgba(0, 0, 0, 0.24) 0px 3px 8px'
      },
      container: {
        center: true
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms')
  ]
};
