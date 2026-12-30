/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        canvas: '#090c14',
        surface: '#101522',
        'surface-elevated': '#151c2e',
        accent: {
          js: '#facc15',
          cyan: '#38bdf8',
          blue: '#3b82f6',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'glow-blue': '0 0 28px -6px rgba(56, 189, 248, 0.45)',
        'glow-js': '0 0 28px -8px rgba(250, 204, 21, 0.4)',
        'card': '0 10px 40px -20px rgba(0, 0, 0, 0.7)',
      },
    },
  },
  plugins: [],
};
