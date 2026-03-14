import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        red:     '#DA0018',
        navy:    '#031527',
        cream:   '#FAF8F5',
        border:  '#E8E3DC',
        muted:   '#7A7066',
        gold:    '#C9A84C',
        wagreen: '#25D366',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'serif'],
        sans:  ['var(--font-jost)', 'sans-serif'],
      },
      keyframes: {
        mq: { to: { transform: 'translateX(-50%)' } },
        wap: {
          '0%, 100%': { boxShadow: '0 4px 20px rgba(37,211,102,.4)' },
          '50%':       { boxShadow: '0 4px 32px rgba(37,211,102,.65)' },
        },
      },
      animation: {
        mq:  'mq 30s linear infinite',
        wap: 'wap 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
