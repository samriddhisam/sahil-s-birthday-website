/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'cursive': ['Brush Script MT', 'Lucida Handwriting', 'Lucida Calligraphy', 'cursive', 'serif'],
        'elegant': ['Brush Script MT', 'Lucida Handwriting', 'Lucida Calligraphy', 'cursive', 'serif'],
        'serif': ['Brush Script MT', 'Lucida Handwriting', 'Georgia', 'serif'],
        'sans': ['Brush Script MT', 'Lucida Handwriting', 'Arial', 'sans-serif'],
        'mono': ['Courier New', 'Consolas', 'Monaco', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'heart-float': 'heart-float 8s linear infinite',
        'typing': 'typing 3.5s steps(40, end), blink-caret .75s step-end infinite',
        'fade-in': 'fade-in 1s ease-in-out',
        'slide-up': 'slide-up 0.8s ease-out',
        'bounce-gentle': 'bounce-gentle 2s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(255, 182, 193, 0.5)' },
          '100%': { boxShadow: '0 0 30px rgba(255, 182, 193, 0.8), 0 0 40px rgba(255, 182, 193, 0.6)' },
        },
        'heart-float': {
          '0%': { transform: 'translateY(100vh) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(-100vh) rotate(360deg)', opacity: '0' },
        },
        typing: {
          'from': { width: '0' },
          'to': { width: '100%' },
        },
        'blink-caret': {
          'from, to': { 'border-color': 'transparent' },
          '50%': { 'border-color': 'pink' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(50px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'bounce-gentle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'love-gradient': 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%)',
        'warm-gradient': 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      },
    },
  },
  plugins: [],
}
