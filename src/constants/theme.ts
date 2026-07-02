/**
 * Nook design tokens.
 *
 * Extracted from the product's reference screens: a garden/nook palette of
 * sage and moss greens on a warm parchment background, a woodblock serif
 * for display type, and a soft rounded sans for everything functional.
 * Every pill, avatar, and card in the app derives from this file — change
 * a value here and it propagates everywhere, rather than hunting through
 * screens for hardcoded hex codes.
 */
import { Platform } from "react-native";

export const palette = {
  // Core greens — from darkest (headline ink / pressed states) to lightest (placeholders)
  moss900: "#22350F", // deep pine, used sparingly for max-contrast text
  moss800: "#2F4B26", // primary brand ink — headlines, nav bar
  moss700: "#3E5E2C", // primary buttons, active tab pill
  moss600: "#4F7134", // links, verified badge
  sage500: "#7C9A5B", // secondary surfaces (input pills, chat bubbles - mine)
  sage400: "#8FAE6C", // photo placeholder tiles, secondary buttons
  sage300: "#A3BE82", // OTP dots, muted icons
  sage200: "#C3D6A6", // progress bar track (inactive half)

  // Neutrals
  parchment: "#FAF8F1", // app background
  cream: "#F5EFDC", // bottom sheet / comment modal background
  ink: "#1C1C1A", // body text on light backgrounds
  inkMuted: "#5B5B54", // secondary body text, timestamps
  white: "#FFFFFF",
  overlayScrim: "rgba(20, 26, 14, 0.55)", // dimmed backdrop behind sheets

  // Functional
  online: "#3ED15C",
  danger: "#C24A3B",
} as const;

export const gradients = {
  splash: ["rgba(20,30,12,0.35)", "rgba(20,30,12,0.75)"] as const,
};

export const radii = {
  xs: 8,
  sm: 12,
  md: 18,
  lg: 24,
  pill: 999,
};

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Fraunces stands in for the bold serif used on "Xác nhận email" / "Đăng nhập" —
// same slab-serif, high-contrast, slightly quirky letterforms (note the low
// x-height "ă" and "â" diacritics need a face with full Vietnamese coverage).
// Nunito supplies the rounded, friendly sans used for every UI label, matching
// the soft pill shapes used throughout.
export const fonts = {
  display: Platform.select({
    ios: "Fraunces-Bold",
    android: "Fraunces-Bold",
    default: "Fraunces_700Bold",
  }),
  displaySemibold: Platform.select({
    ios: "Fraunces-SemiBold",
    android: "Fraunces-SemiBold",
    default: "Fraunces_600SemiBold",
  }),
  body: Platform.select({
    ios: "Nunito-Regular",
    android: "Nunito-Regular",
    default: "Nunito_400Regular",
  }),
  bodyMedium: Platform.select({
    ios: "Nunito-Medium",
    android: "Nunito-Medium",
    default: "Nunito_500Medium",
  }),
  bodySemibold: Platform.select({
    ios: "Nunito-SemiBold",
    android: "Nunito-SemiBold",
    default: "Nunito_600SemiBold",
  }),
  bodyBold: Platform.select({
    ios: "Nunito-Bold",
    android: "Nunito-Bold",
    default: "Nunito_700Bold",
  }),
};

export const type = {
  h1: { fontFamily: fonts.display, fontSize: 34, lineHeight: 40, color: palette.moss700 },
  h2: { fontFamily: fonts.display, fontSize: 26, lineHeight: 32, color: palette.moss700 },
  h3: { fontFamily: fonts.displaySemibold, fontSize: 20, lineHeight: 26, color: palette.moss800 },
  subtitle: { fontFamily: fonts.bodyMedium, fontSize: 15, lineHeight: 21, color: palette.moss600 },
  body: { fontFamily: fonts.body, fontSize: 15, lineHeight: 21, color: palette.ink },
  bodyStrong: { fontFamily: fonts.bodySemibold, fontSize: 15, lineHeight: 21, color: palette.ink },
  caption: { fontFamily: fonts.bodyMedium, fontSize: 13, lineHeight: 18, color: palette.inkMuted },
  button: { fontFamily: fonts.bodyBold, fontSize: 17, lineHeight: 22, color: palette.white },
};

export const shadow = {
  soft: {
    shadowColor: palette.moss900,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  raised: {
    shadowColor: palette.moss900,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 20,
    elevation: 8,
  },
};

const theme = { palette, gradients, radii, spacing, fonts, type, shadow };
export default theme;
