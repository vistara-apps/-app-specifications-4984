/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        surface: 'hsl(240, 10%, 8%)',
        text: 'hsl(220, 10%, 90%)',
        'text-secondary': 'hsl(220, 5%, 60%)',
        primary: 'hsl(142, 76%, 36%)',
        accent: 'hsl(142, 76%, 50%)',
        success: 'hsl(142, 76%, 36%)',
        warning: 'hsl(45, 95%, 55%)',
        error: 'hsl(0, 80%, 65%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(142, 76%, 36%, 0.12)',
        'button': '0 4px 12px hsla(142, 76%, 36%, 0.2)',
        'glow': '0 0 20px hsla(142, 76%, 50%, 0.4)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
        '2xl': '48px',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: 1, boxShadow: '0 0 20px hsla(142, 76%, 50%, 0.4)' },
          '50%': { opacity: 0.8, boxShadow: '0 0 30px hsla(142, 76%, 50%, 0.6)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}