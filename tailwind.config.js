/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0F172A',
          50: '#F8FAFC',
          100: '#EFF3F8',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F1E33',
          950: '#091220',
        },
        brain: {
          50: '#F0F5FA',
          100: '#E1EBF5',
          200: '#C4D7EC',
          300: '#94B4D8',
          400: '#5C87B8',
          500: '#2B5B8C',
          600: '#16365D',
          700: '#112B4B',
          800: '#0D213A',
          900: '#09182B',
          950: '#050E1A',
          DEFAULT: '#16365D',
        },
        electric: {
          50: '#F1F5F9',
          100: '#E2E8F0',
          200: '#CBD5E1',
          300: '#94A3B8',
          400: '#6482A3',
          500: '#3B6E9C',
          600: '#25507A',
          700: '#1B3E61',
          DEFAULT: '#3B6E9C',
        },
        accentPink: {
          50: '#F0F4F8',
          500: '#4A6FA5',
          600: '#35588A',
          DEFAULT: '#4A6FA5',
        },
        surface: {
          light: '#F4F7FA',
          card: '#FFFFFF',
          dark: '#091220',
          darkCard: '#0F1E33',
          darkBorder: '#1E3352',
        },
        successGreen: '#22C55E',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'soft-sm': '0 2px 8px -2px rgba(15, 23, 42, 0.05)',
        'soft': '0 10px 30px -10px rgba(15, 23, 42, 0.08)',
        'soft-lg': '0 20px 40px -15px rgba(15, 23, 42, 0.12)',
        'glow-violet': '0 0 30px -5px rgba(22, 54, 93, 0.28)',
        'glow-blue': '0 0 30px -5px rgba(59, 110, 156, 0.28)',
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'marquee-reverse': 'marquee-reverse 30s linear infinite',
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
};
