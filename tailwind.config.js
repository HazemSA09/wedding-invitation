/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        secondary: 'hsl(var(--secondary))',
        muted: 'hsl(var(--muted))',
        primary: 'hsl(var(--primary))',
        ring: 'hsl(var(--ring))',
      },
      /**
       * الخطوط العربية المقابلة لخطوط النسخة الأصلية:
       *   Instrument Serif      → Amiri                  (نسخ كلاسيكي)
       *   Ballet / La Doulaise  → Aref Ruqaa             (خط الرقعة، للأسماء)
       *   Inter                 → IBM Plex Sans Arabic   (نص صغير)
       */
      fontFamily: {
        display: ['Amiri', 'serif'],
        body: ['Amiri', 'serif'],
        ballet: ['"Aref Ruqaa"', 'Amiri', 'serif'],
        doulaise: ['"Aref Ruqaa"', 'Amiri', 'serif'],
        helvetica: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
