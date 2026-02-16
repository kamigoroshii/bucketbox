import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Olive Green Color Palette
        olive: {
          50: '#f7f8f3',
          100: '#eef0e6',
          200: '#dce2cd',
          300: '#c4cdb0',
          400: '#a8b58d',
          500: '#8c9d6f',  // Primary olive
          600: '#6d7d54',
          700: '#566243',
          800: '#465038',
          900: '#3b4330',
          950: '#1f2418',
        },
        // Complementary colors
        sage: {
          50: '#f6f8f6',
          100: '#e3eae3',
          200: '#c7d5c7',
          300: '#9db99d',
          400: '#739973',
          500: '#547d54',  // Sage green
          600: '#426342',
          700: '#354f35',
          800: '#2c3f2c',
          900: '#253425',
        },
        moss: {
          50: '#f4f6f3',
          100: '#e6ebe4',
          200: '#cdd7c9',
          300: '#abbca5',
          400: '#849c7c',
          500: '#67825e',  // Moss green
          600: '#4f674a',
          700: '#3f523c',
          800: '#354332',
          900: '#2d382b',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'olive-gradient': 'linear-gradient(135deg, #8c9d6f 0%, #67825e 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
