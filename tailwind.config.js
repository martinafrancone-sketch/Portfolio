/** @type {import('tailwindcss').Config} */

// ─── Design tokens sourced from design-system.tokens.json ────────────────────
// Primitives: Color / Scale
// Semantic:   Fontsize / Line height / Paragraph spacing / Sizes / Type

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // ── Colors ──────────────────────────────────────────────────────────────
      // Primitive palette
      colors: {
        white: {
          100: '#E1E1E1',
        },
        blue: {
          100: '#131946',
          200: '#BBC6CE',
        },
        black: {
          100: '#161616',
          200: '#0A0809',
        },
        /** Accent — logo, key dividers, highlighted home bio */
        brand: {
          accent: '#333E8B',
        },
        // Semantic – Border
        border: {
          primary: '#E1E1E1',
        },
        // Semantic – Text
        text: {
          base: '#E1E1E1',
          highlight: '#BBC6CE',
          'button-text': '#0A0809',
        },
        // Semantic – Surface
        surface: {
          'button-on': '#E1E1E1',
          'button-off': '#0A0809',
          'button-hover': '#BBC6CE',
          'bg-base': '#0A0809',
          'bg-highlight': '#161616',
          'bg-highlight-blue': '#131946',
        },
      },

      // ── Font families ────────────────────────────────────────────────────────
      // Type / Font family
      fontFamily: {
        body: ['Roboto', 'sans-serif'],
        heading: ['"Dela Gothic One"', 'sans-serif'],
      },

      // ── Font weights ─────────────────────────────────────────────────────────
      // Type / Font weight
      fontWeight: {
        regular: '400',
        semibold: '600',
        bold: '700',
      },

      // ── Font sizes ───────────────────────────────────────────────────────────
      // Fontsize tokens – [fontSize, { lineHeight }] tuples
      fontSize: {
        'body-sm': ['16px', { lineHeight: '24px' }],
        'body-md': ['20px', { lineHeight: '28px' }],
        'body-lg': ['24px', { lineHeight: '40px' }],
        h3: ['28px', { lineHeight: '32px' }],
        h2: ['32px', { lineHeight: '40px' }],
        h1: ['40px', { lineHeight: '64px' }],
      },

      // ── Line heights ─────────────────────────────────────────────────────────
      // Line height tokens (standalone, for manual overrides)
      lineHeight: {
        'body-sm': '24px',
        'body-md': '28px',
        'body-lg': '40px',
        h3: '32px',
        h2: '40px',
        h1: '64px',
      },

      // ── Spacing ──────────────────────────────────────────────────────────────
      // Scale + Sizes / Spacing tokens
      spacing: {
        0: '0px',
        1: '1px',
        2: '2px',
        4: '4px',
        8: '8px',
        12: '12px',
        16: '16px',
        20: '20px',
        24: '24px',
        28: '28px',
        32: '32px',
        40: '40px',
        64: '64px',
        80: '80px',
        120: '120px',
        160: '160px',
        200: '200px',
        // Semantic spacing aliases
        'sp-4': '4px',
        'sp-8': '8px',
        'sp-16': '16px',
        'sp-24': '24px',
        'sp-32': '32px',
        'sp-40': '40px',
      },

      // ── Border radius ────────────────────────────────────────────────────────
      // Sizes / Radius tokens
      borderRadius: {
        none: '0px',
        'rd-4': '4px',
        'rd-8': '8px',
        'rd-16': '16px',
        'rd-24': '24px',
        'rd-32': '32px',
        'rd-40': '40px',
        'rd-200': '200px',
      },

      // ── Border widths ────────────────────────────────────────────────────────
      // Sizes / Border tokens
      borderWidth: {
        0: '0px',
        1: '1px',
        2: '2px',
      },
    },
  },
  plugins: [],
}
