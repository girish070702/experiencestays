import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FFF1F2',
          100: '#FFE4E6',
          200: '#FECDD3',
          300: '#FDA4AF',
          400: '#FB7185',
          500: '#FF385C', // Experience Stays Primary Action
          600: '#E00B41',
          700: '#BE123C',
          800: '#9F1239',
          900: '#881337',
        },
        neutral: {
          50: '#FAFAFA',
          100: '#F7F7F7', // Background Surface
          200: '#EBEBEB', // Border Subdued
          300: '#DDDDDD', // Border Standard
          400: '#B0B0B0', // Icon Neutral
          500: '#717171', // Secondary Subtext
          600: '#5E5E5E',
          700: '#484848',
          800: '#222222', // Primary Headings
          900: '#1A1A1A', // Primary Body Text
        },
        success: {
          500: '#008A05',
          50: '#F0FDF4',
        },
        warning: {
          500: '#C13515',
          50: '#FFF7ED',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Airbnb Cereal VF"', 'Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Airbnb Cereal VF"', 'sans-serif'],
      },
      minHeight: {
        touch: '44px',
      },
      minWidth: {
        touch: '44px',
      },
    },
  },
  plugins: [],
};

export default config;
