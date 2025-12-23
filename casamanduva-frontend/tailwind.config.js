export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'ivory': '#FAFAFA',
        'warm-beige': '#F5E6D3',
        'charcoal': '#2C2C2C',
        'soft-black': '#3A3A3A',
        'gold': '#D4AF37',
        'gold-dark': '#B5952F',
        'text-light': '#666666'
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Outfit', 'sans-serif']
      },
      spacing: {
        '128': '32rem'
      }
    }
  },
  plugins: []
}
