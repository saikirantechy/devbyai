/**
 * DEVByAi Design System - Tokens
 * Defines reusable design values for colors, spacing, typography, borders, and animations.
 * Follows the master prompt's design system requirements.
 */

/* ==============================================================
   Color Tokens
   ============================================================== */

/* Primary color palette - Deep charcoal with electric accents */
export const colors = {
  /* Background colors */
  background: "#0f0f23",
  backgroundLight: "#1a1a3e",
  surface: "#f5f7fa",
  surfaceLight: "#e4e8f0",
  card: "#ffffff",
  cardHover: "#f0f2f5",

  /* Primary accent colors */
  primary: "#e94560",       /* Electric red/coral */
  primaryDark: "#ff6b6b",  /* Primary hover/active */
  primaryGradientStart: "#e94560",
  primaryGradientEnd: "#ff6b6b",

  /* Secondary accent colors */
  secondary: "#764ba2",     /* Purple accent */
  secondaryDark: "#5a3275",

  /* Neutral colors */
  neutralDark: "#0f0f23",
  neutralMedium: "#1a1a3e",
  neutralLight: "#f8f9fa",
  neutralLighter: "#f5f7fa",
  textPrimary: "#ffffff",
  textSecondary: "#e0e0e0",
  textMuted: "#6b6b6b",
  textLight: "#b0b0b0",

  /* Status colors */
  success: "#4ade80",
  successSoft: "#bbf7d0",
  error: "#f87171",
  errorSoft: "#fecaca",
  warning: "#f59e0b",
  warningSoft: "#fef3c7",

  /* Info colors */
  info: "#63b3ed",
  infoSoft: "#bfdbfe",
}

/* ==============================================================
   Typography Tokens
   ============================================================== */

export const typography = {
  fontFamily: "'Inter', 'Roboto', 'Segoe UI', system-ui, -apple-system, sans-serif",
  fontFamilyMonospace: "'Fira Code', 'Consolas', 'Monaco', monospace",

  /* Font sizes */
  fontSize: {
    xs: "0.75rem",    /* 12px */
    sm: "0.875rem",   /* 14px */
    md: "1rem",       /* 16px */
    lg: "1.25rem",    /* 20px */
    xl: "1.5rem",     /* 24px */
    "2xl": "2rem",    /* 32px */
    "3xl": "3rem",    /* 48px */
    "4xl": "4rem",    /* 64px */
    "5xl": "6rem",    /* 96px */
  },

  /* Font weights */
  fontWeight: {
    thin: 100,
    extralight: 200,
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
  },

  /* Line heights */
  lineHeight: {
    none: "1",
    tighter: "1.25",
    tight: "1.35",
    normal: "1.5",
    relaxed: "1.625",
    loose: "2",
  },

  /* Letter spacing */
  letterSpacing: {
    tighter: "-0.05em",
    tight: "-0.025em",
    normal: "0em",
    wide: "0.025em",
    wider: "0.05em",
    widest: "0.1em",
  },
}

/* ==============================================================
   Spacing Tokens
   ============================================================== */

export const spacing = {
  0: "0",
  1: "0.25rem",   /* 4px */
  2: "0.5rem",    /* 8px */
  3: "0.75rem",   /* 12px */
  4: "1rem",      /* 16px */
  5: "1.5rem",    /* 24px */
  6: "2rem",      /* 32px */
  7: "3rem",      /* 48px */
  8: "4rem",      /* 64px */
  10: "2.5rem",   /* 40px */
  12: "3rem",     /* 48px */
  16: "4rem",     /* 64px */
  20: "5rem",     /* 80px */
  24: "6rem",     /* 96px */
}

/* ==============================================================
   Border Radius Tokens
   ============================================================== */

export const borderRadius = {
  none: "0",
  sm: "0.125rem",   /* 2px */
  md: "0.3rem",    /* 4px */
  lg: "0.5rem",    /* 8px */
  xl: "0.75rem",   /* 12px */
  full: "9999px",
}

/* ==============================================================
   Shadow Tokens
   ============================================================== */

export const shadows = {
  sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
  lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
  xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
  xxlg: "0 25px 50px -10px rgba(0, 0, 0, 0.1), 0 0 20px -5px rgba(0, 0, 0, 0.05)",
}

export const shadowCard = "0 4px 20px rgba(0, 0, 0, 0.5)"

/* ==============================================================
   Animation Tokens
   ============================================================== */

export const transition = {
  default: "all 0.2s ease-in-out",
  fast: "all 0.15s ease-in-out",
  slow: "all 0.3s ease-in-out",
  easeIn: "cubic-bezier(0.4, 0, 0.2, 1)",
  easeOut: "cubic-bezier(0, 0, 0.2, 1)",
  easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
}

export const transitionDuration = {
  fastest: "150ms",
  faster: "200ms",
  fast: "300ms",
  normal: "500ms",
  slow: "700ms",
  slower: "1000ms",
}

/* ==============================================================
   Z-Index Tokens
   ============================================================== */

export const zIndex = {
  base: 0,
  header: 10,
  overlay: 100,
  modal: 1000,
  tooltip: 1100,
}

/* ==============================================================
   Breakpoints for Responsive Design
   ============================================================== */

export const breakpoints = {
  sm: "640px",   /* >=640px */
  md: "768px",   /* >=768px */
  lg: "1024px",  /* >=1024px */
  xl: "1280px",  /* >=1280px */
  "2xl": "1536px", /* >=1536px */
}

/* ==============================================================
   Opacity Tokens
   ============================================================== */

export const opacity = {
  0: "0",
  25: "0.25",
  50: "0.5",
  75: "0.75",
  100: "100",
}

/* ==============================================================
   Export All Tokens
   ============================================================== */

export type ColorKey = keyof typeof colors
export type TypographyKey = keyof typeof typography
export type SpacingKey = keyof typeof spacing
export type BorderRadiusKey = keyof typeof borderRadius
export type ShadowKey = keyof typeof shadows
export type TransitionKey = keyof typeof transition
export type ZIndexKey = keyof typeof zIndex
export type BreakpointKey = keyof typeof breakpoints
export type OpacityKey = keyof typeof opacity
