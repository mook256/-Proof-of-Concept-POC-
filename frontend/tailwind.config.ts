import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          'primary-dark': '#003C71',
          'primary-blue': '#009CDE',
          'brand-blue': '#315DAE',
          teal: '#0085AD',
          sky: '#59CBE8',
          lavender: '#B6B8DC',
          neutral: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['Sarabun', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
  // Allow MUI to take precedence with its own styles
  important: false,
};

export default config;
