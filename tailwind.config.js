export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E88E5',
        'primary-dark': '#1565C0',
        'primary-light': '#42A5F5',
        aqua: '#00BCD4',
        softwhite: '#F8FAFF',
        darknavy: '#0D1B2A',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['Manrope', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'ripple': 'ripple 2s ease-out infinite',
        'drop-1': 'dropFall 2.4s ease-in infinite',
        'drop-2': 'dropFall 2.4s ease-in 0.8s infinite',
        'drop-3': 'dropFall 2.4s ease-in 1.6s infinite',
        'gradient': 'gradientShift 6s ease infinite',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'count-up': 'countUp 0.5s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        ripple: {
          '0%': { transform: 'scale(0.8)', opacity: '0.8' },
          '100%': { transform: 'scale(2.5)', opacity: '0' },
        },
        dropFall: {
          '0%': { transform: 'translateY(-8px) scale(0.8)', opacity: '0' },
          '30%': { opacity: '1' },
          '100%': { transform: 'translateY(48px) scale(1)', opacity: '0' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        countUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
