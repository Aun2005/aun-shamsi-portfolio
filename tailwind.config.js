/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: { DEFAULT: '#F8F9F6', soft: '#F1F3ED' },
        navy: '#172B3A',
        teal: { DEFAULT: '#4C8C89', dark: '#3A6F6C', light: '#7FC0BB' },
        ink: { DEFAULT: '#112230', 2: '#172B3A' },
        panel: '#1D3546',
        amber: '#F2B84B',
        coral: '#F0806A',
        violet: '#9C8CF5',
        sky: '#64B5E8',
        emerald: '#34C78A',
        sage: '#A8C3B0',
        dusty: '#91AFC5',
        stone: '#737B80',
      },
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      boxShadow: {
        soft: '0 1px 2px rgba(0,0,0,.18), 0 12px 32px -16px rgba(0,0,0,.45)',
        lift: '0 2px 6px rgba(0,0,0,.2), 0 28px 56px -20px rgba(0,0,0,.6), 0 0 0 1px rgba(127,192,187,.12)',
      },
      maxWidth: { site: '1200px' },
    },
  },
  plugins: [],
}
