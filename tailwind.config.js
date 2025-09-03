/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: process.env.NODE_ENV === 'production' ? [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ] : [], // Empty in dev to disable CSS generation for speed testing
  safelist: [
    // Core colors and variants actually used in the app - keep minimal for performance
    'text-foreground',
    'text-muted-foreground',
    'text-muted',
    'text-primary',
    'text-destructive',
    'text-warning',
    'text-secondary',
    'text-accent',
    'bg-background',
    'bg-muted',
    'bg-card',
    'bg-primary',
    'bg-destructive',
    'bg-accent',
    'bg-secondary',
    'border-border',
    'border-primary',
    'border-muted',
    'border-destructive',
    // Specific hover variants for interactive elements
    'hover:bg-accent',
    'hover:bg-primary',
    'hover:border-primary',
    'hover:text-accent',
    'hover:text-primary',
    // Focus variants for accessibility
    'focus:bg-accent',
    'focus:border-primary',
    'focus:text-primary',
    // Specific utility classes used in the app
    'neon-glow-primary',
    'neon-glow-secondary',
    'neon-glow-accent',
    'neon-glow-intense',
    'pulse-cta',
    'glitch-effect',
    'transition-neon',
    'transition-smooth',
    'surface-elevation',
    // Specific opacity and spacing used
    'bg-muted/20',
    'bg-primary/10',
    'border-primary/50'
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "var(--color-border)", // acid-green-60
        input: "var(--color-input)", // gray-900
        ring: "var(--color-ring)", // acid-green
        background: "var(--color-background)", // black
        foreground: "var(--color-foreground)", // white
        primary: {
          DEFAULT: "var(--color-primary)", // acid-green
          foreground: "var(--color-primary-foreground)", // black
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", // magenta
          foreground: "var(--color-secondary-foreground)", // white
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", // neon-red
          foreground: "var(--color-destructive-foreground)", // white
        },
        muted: {
          DEFAULT: "var(--color-muted)", // gray-900
          foreground: "var(--color-muted-foreground)", // gray-300
        },
        accent: {
          DEFAULT: "var(--color-accent)", // cyan
          foreground: "var(--color-accent-foreground)", // black
        },
        popover: {
          DEFAULT: "var(--color-popover)", // gray-900
          foreground: "var(--color-popover-foreground)", // white
        },
        card: {
          DEFAULT: "var(--color-card)", // gray-900
          foreground: "var(--color-card-foreground)", // white
        },
        success: {
          DEFAULT: "var(--color-success)", // acid-green
          foreground: "var(--color-success-foreground)", // black
        },
        warning: {
          DEFAULT: "var(--color-warning)", // gold
          foreground: "var(--color-warning-foreground)", // black
        },
        error: {
          DEFAULT: "var(--color-error)", // neon-red
          foreground: "var(--color-error-foreground)", // white
        },
      },
      fontFamily: {
        'heading': ['Orbitron', 'sans-serif'], // futuristic-cyberpunk
        'body': ['Inter', 'sans-serif'], // contemporary-system
        'caption': ['Rajdhani', 'sans-serif'], // condensed-cyberpunk
        'mono': ['JetBrains Mono', 'monospace'], // technical-data
      },
      borderRadius: {
        lg: "8px", // subtle-technical
        md: "6px", // medium-technical
        sm: "4px", // small-technical
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "pulse-neon": {
          "0%, 100%": {
            boxShadow: "0 0 8px rgba(57, 255, 20, 0.4)",
          },
          "50%": {
            boxShadow: "0 0 16px rgba(57, 255, 20, 0.6)",
          },
        },
        "glitch": {
          "0%, 98%": {
            transform: "translateX(0)",
          },
          "99%": {
            transform: "translateX(2px)",
          },
          "100%": {
            transform: "translateX(-2px)",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "pulse-neon": "pulse-neon 857ms infinite",
        "glitch": "glitch 3000ms infinite",
      },
      spacing: {
        '18': '4.5rem', // 72px
        '88': '22rem', // 352px
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}