import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}'],
  theme: {
    screens: {
      'xs': '375px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
      '3xl': '1920px'
    },
    extend: {
      colors: {
        accent: '#FDB056',
        timer: '#FFBB00',
        primary: '#FFFFFF',
        dark: '#191E1F',
        secondary: '#919191',
        gray: '#313637',
        'light-gray': '#484D4E',
        'light-gray-primary': '#9B9B9B',
        'light-gray-secondary': '#CDCDCD',
        grey: '#2D3233',
        'light-green': '#81FE95',
        green: '#1D5B43'
      },
    },
  },
  plugins: [],
}

export default config