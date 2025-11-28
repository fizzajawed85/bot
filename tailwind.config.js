// tailwind.config.js
module.exports = {
  darkMode: 'class', 
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        rainbow: {
          red: '#FF4C4C',
          orange: '#FF964F',
          yellow: '#FFD93D',
          green: '#6CE083',
          blue: '#4D96FF',
          indigo: '#845EC2',
          violet: '#D64FF3'
        },
        'es-bg': '#FFF8F2',
        'es-bg-dark': '#1E1E2F',
        'es-card': '#FFFFFF',
        'es-card-dark': '#2A2A3F',
        'es-primary': '#FFD166',
        'es-accent': '#90E0EF',
        'es-text': '#153243',
        'es-text-dark': '#E5E5E5',
        'es-muted': '#7B8A8B',
        'es-muted-dark': '#A0A0A0',
      },
      borderRadius: {
        'lg-2xl': '18px'
      },
      boxShadow: {
        'es-md': '0 8px 30px rgba(15,15,20,0.06)',
        'es-md-dark': '0 8px 30px rgba(0,0,0,0.5)',
      }
    },
  },
  plugins: [],
}
