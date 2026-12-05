import { createTheme } from "@mui/material/styles";
import { Roboto } from "@googlefonts/mui-googlefonts";
import { designTokens } from "./designTokens";

// Create MUI theme with DevByAi design tokens
export const theme = createTheme({
  typography: {
    fontFamily: designTokens.typography.fontFamily,
    h1: {
      fontFamily: designTokens.typography.fontFamily,
      fontWeight: designTokens.typography.fontWeight.bold,
      fontSize: designTokens.typography.fontSize["4xl"],
      lineHeight: designTokens.typography.lineHeight.tighter,
      letterSpacing: designTokens.typography.letterSpacing.tighter,
    },
    h2: {
      fontFamily: designTokens.typography.fontFamily,
      fontWeight: designTokens.typography.fontWeight.bold,
      fontSize: designTokens.typography.fontSize["3xl"],
      lineHeight: designTokens.typography.lineHeight.tighter,
      letterSpacing: designTokens.typography.letterSpacing.tighter,
    },
    h3: {
      fontFamily: designTokens.typography.fontFamily,
      fontWeight: designTokens.typography.fontWeight.bold,
      fontSize: designTokens.typography.fontSize["2xl"],
      lineHeight: designTokens.typography.lineHeight.tighter,
      letterSpacing: designTokens.typography.letterSpacing.tighter,
    },
    h4: {
      fontFamily: designTokens.typography.fontFamily,
      fontWeight: designTokens.typography.fontWeight.bold,
      fontSize: designTokens.typography.fontSize.lg,
      lineHeight: designTokens.typography.lineHeight.tighter,
      letterSpacing: designTokens.typography.letterSpacing.normal,
    },
    h5: {
      fontFamily: designTokens.typography.fontFamily,
      fontWeight: designTokens.typography.fontWeight.bold,
      fontSize: designTokens.typography.fontSize.lg,
      lineHeight: designTokens.typography.lineHeight.normal,
      letterSpacing: designTokens.typography.letterSpacing.normal,
    },
    h6: {
      fontFamily: designTokens.typography.fontFamily,
      fontWeight: designTokens.typography.fontWeight.semibold,
      fontSize: designTokens.typography.fontSize.md,
      lineHeight: designTokens.typography.lineHeight.normal,
      letterSpacing: designTokens.typography.letterSpacing.normal,
    },
    body1: {
      fontFamily: designTokens.typography.fontFamily,
      fontWeight: designTokens.typography.fontWeight.normal,
      fontSize: designTokens.typography.fontSize.md,
      lineHeight: designTokens.typography.lineHeight.relaxed,
      letterSpacing: designTokens.typography.letterSpacing.normal,
    },
    body2: {
      fontFamily: designTokens.typography.fontFamily,
      fontWeight: designTokens.typography.fontWeight.normal,
      fontSize: designTokens.typography.fontSize.sm,
      lineHeight: designTokens.typography.lineHeight.relaxed,
      letterSpacing: designTokens.typography.letterSpacing.normal,
    },
    button: {
      fontFamily: designTokens.typography.fontFamily,
      fontWeight: designTokens.typography.fontWeight.medium,
      fontSize: designTokens.typography.fontSize.sm,
      textTransform: "none",
    },
  },
  colorSchemes: {
    light: {
      palette: {
        mode: "light",
        primary: {
          main: designTokens.colors.primary,
          light: designTokens.colors.primaryLight,
          dark: designTokens.colors.primaryDark,
        },
        secondary: {
          main: designTokens.colors.secondary,
          light: designTokens.colors.secondaryDark,
          dark: designTokens.colors.secondary,
        },
        neutral: {
          dark: designTokens.colors.neutralDark,
          medium: designTokens.colors.neutralMedium,
          light: designTokens.colors.neutralLight,
          lighter: designTokens.colors.neutralLighter,
        },
        text: {
          primary: designTokens.colors.textPrimary,
          secondary: designTokens.colors.textSecondary,
          muted: designTokens.colors.textMuted,
          light: designTokens.colors.textLight,
        },
        background: {
          default: designTokens.colors.backgroundLight,
          paper: designTokens.colors.surface,
        },
        divider: "rgba(0, 0, 0, 0.1)",
      },
    },
    dark: {
      palette: {
        mode: "dark",
        primary: {
          main: designTokens.colors.primary,
          light: designTokens.colors.primaryLight,
          dark: designTokens.colors.primaryDark,
        },
        secondary: {
          main: designTokens.colors.secondary,
          light: designTokens.colors.secondaryDark,
          dark: designTokens.colors.secondary,
        },
        neutral: {
          dark: designTokens.colors.neutralDark,
          medium: designTokens.colors.neutralMedium,
          light: designTokens.colors.neutralLight,
          lighter: designTokens.colors.neutralLighter,
        },
        text: {
          primary: designTokens.colors.textPrimary,
          secondary: designTokens.colors.textSecondary,
          muted: designTokens.colors.textMuted,
          light: designTokens.colors.textLight,
        },
        background: {
          default: designTokens.colors.background,
          paper: designTokens.colors.card,
        },
        divider: "rgba(255, 255, 255, 0.1)",
      },
    },
  },
  shape: {
    borderRadius: designTokens.borderRadius.md,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: designTokens.borderRadius.md,
          fontFamily: designTokens.typography.fontFamily,
          fontWeight: designTokens.typography.fontWeight.medium,
          transition: designTokens.transition.default,
          textTransform: "none",
        },
        containedPrimary: {
          background: "linear-gradient(135deg, #e94560, #ff6b6b)",
          color: "#ffffff",
          "&:hover": {
            background: "linear-gradient(135deg, #ff6b6b, #e94560)",
          },
        },
        outlinedPrimary: {
          border: "1px solid #e94560",
          color: "#e94560",
          "&:hover": {
            background: "rgba(233, 69, 96, 0.1)",
          },
        },
        textPrimary: {
          color: "#e94560",
          "&:hover": {
            background: "rgba(233, 69, 96, 0.1)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: designTokens.borderRadius.lg,
          backgroundColor: designTokens.colors.card,
          boxShadow: designTokens.shadows.md,
          transition: designTokens.transition.default,
        },
        elevation1: {
          boxShadow: designTokens.shadows.sm,
        },
        elevation2: {
          boxShadow: designTokens.shadows.md,
        },
        elevation3: {
          boxShadow: designTokens.shadows.md,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: "linear-gradient(135deg, #0f0f23, #1a1a3e)",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: designTokens.colors.background,
          color: designTokens.colors.textPrimary,
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: designTokens.colors.textSecondary,
          textDecoration: "none",
          "&:hover": {
            color: designTokens.colors.primary,
          },
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          "@font-face": {
            fontFamily: designTokens.typography.fontFamily,
            fontStyle: "normal",
            fontWeight: designTokens.typography.fontWeight.normal,
            src: {
              1: "url(https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap)",
            },
          },
        },
      },
    },
  },
});

export default theme;