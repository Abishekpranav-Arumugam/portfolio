/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        opensans: ['"Open Sans"', 'sans-serif'],
        poppins: ['"Poppins"', 'sans-serif'],
        mono: ['"Roboto Mono"', 'monospace'],
      },
      colors: {
        bodyBg: '#f2f5f8',
        canvasDark: '#0b0c0e',
        boxDark: '#16181b',
        surfaceSubtle: '#f8fafc',
        surfaceDarkSubtle: '#1e2125',
        ink: '#111315',
        pColor: '#52565c',
        pColorDark: '#a4abb5',
      },
      boxShadow: {
        avatarText: '0 8px 24px 0 rgba(17, 19, 21, 0.14)',
        sectionBoxShadow: '0 6px 24px 0 rgba(17, 19, 21, 0.06)',
        sectionBoxShadowHover: '0 14px 36px 0 rgba(17, 19, 21, 0.10)',
        cardHover: '0 10px 28px 0 rgba(17, 19, 21, 0.08)',
        darkBox: '0 10px 30px 0 rgba(0, 0, 0, 0.45)',
        darkSectionHover: '0 14px 36px 0 rgba(0, 0, 0, 0.55)',
      },
      transitionTimingFunction: {
        custom: 'cubic-bezier(0.165, 0.84, 0.44, 1)',
      },
      keyframes: {
        lineMove: {
          '0%': { top: '-80px' },
          '100%': { top: '100%' },
        },
        loaderLetter: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
      },
      animation: {
        bgLine: 'lineMove 8s linear infinite',
        loader: 'loaderLetter 1s linear infinite',
      },
    },
  },
  plugins: [],
}

