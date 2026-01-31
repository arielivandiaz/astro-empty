import fs from 'fs'
import path from 'path'

// Cargar configuración del tema con fallback
let theme;
try {
  theme = JSON.parse(fs.readFileSync(path.resolve('./src/config/theme.json'), 'utf8'))
} catch (error) {
  console.warn('No se pudo cargar theme.json, usando valores por defecto')
  theme = {
    colors: {
      default: {
        theme_color: {
          primary: "#2476FF",
          secondary: "#0039E6", 
          tertiary: "#2476FF",
          body: "#eee",
          border: "#2476FF",
          theme_light: "#F6F7F9"
        },
        text_color: {
          default: "#3b3b3b",
          dark: "#2476FF",
          light: "#0A0A0A99"
        }
      }
    },
    fonts: {
      font_size: { base: "16", scale: "1.185" }
    }
  }
}

// Cálculos de tipografía
const font_base = Number(
  theme.fonts?.font_size?.base 
    ? theme.fonts.font_size.base.toString().replace("px", "") 
    : "16"
)
const font_scale = Number(theme.fonts?.font_size?.scale || "1.25")

// Escalas tipográficas más marcadas para mejor jerarquía visual
const h6 = 1.0    // 16px (base)
const h5 = 1.125  // 18px
const h4 = 1.25   // 20px  
const h3 = 1.5    // 24px
const h2 = 1.875  // 30px
const h1 = 2.25   // 36px

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  
  theme: {
    colors: {
      // Colores básicos
      transparent: 'transparent',
      current: 'currentColor',
      white: '#ffffff',
      black: '#000000',
      
      // Colores del tema
      text: theme.colors.default.text_color.default,
      light: theme.colors.default.text_color.light,
      dark: theme.colors.default.text_color.dark,
      primary: theme.colors.default.theme_color.primary,
      secondary: theme.colors.default.theme_color.secondary,
      tertiary: theme.colors.default.theme_color.tertiary,
      body: theme.colors.default.theme_color.body,
      border: theme.colors.default.theme_color.border,
      'theme-light': theme.colors.default.theme_color.theme_light,
      'theme-dark': theme.colors.default.theme_color.theme_dark || '#1e293b',
      
      // Colores adicionales para componentes
      gray: {
        50: '#f9fafb',
        100: '#f3f4f6',
        200: '#e5e7eb',
        300: '#d1d5db',
        400: '#9ca3af',
        500: '#6b7280',
        600: '#4b5563',
        700: '#374151',
        800: '#1f2937',
        900: '#111827',
      },
      red: {
        50: '#fef2f2',
        100: '#fee2e2',
        200: '#fecaca',
        300: '#fca5a5',
        400: '#f87171',
        500: '#ef4444',
        600: '#dc2626',
        700: '#b91c1c',
        800: '#991b1b',
        900: '#7f1d1d',
      },
    },
    
    fontSize: {
      'xs': '0.75rem',
      'sm': '0.875rem',
      'base': font_base + 'px',
      'base-sm': (font_base * 0.8) + 'px',
      'lg': '1.125rem',
      'xl': '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
      '6xl': '3.75rem',
      'h1': h1 + 'rem',
      'h1-sm': (h1 * 0.9) + 'rem',
      'h2': h2 + 'rem',
      'h2-sm': (h2 * 0.9) + 'rem',
      'h3': h3 + 'rem',
      'h3-sm': (h3 * 0.9) + 'rem',
      'h4': h4 + 'rem',
      'h5': h5 + 'rem',
      'h6': h6 + 'rem',
    },
    
    fontFamily: {
      primary: ['Raleway', 'sans-serif'],
      secondary: ['Raleway', 'sans-serif'],
      sans: ['Raleway', 'ui-sans-serif', 'system-ui'],
      serif: ['ui-serif', 'Georgia'],
      mono: ['ui-monospace', 'SFMono-Regular'],
    },
    
    screens: {
      sm: '540px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    
    container: {
      center: true,
      padding: '2rem',
    },
  },
  
  // Agregar utilidades CSS personalizadas
  plugins: [
    // Plugin para line-clamp
    function({ addUtilities }) {
      addUtilities({
        '.line-clamp-1': {
          overflow: 'hidden',
          display: '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '1',
        },
        '.line-clamp-2': {
          overflow: 'hidden',
          display: '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '2',
        },
        '.line-clamp-3': {
          overflow: 'hidden',
          display: '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '3',
        },
        '.line-clamp-4': {
          overflow: 'hidden',
          display: '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '4',
        },
      })
    }
  ]
}
