import type { TextStyle } from "react-native";

// One visual source of truth. Paper-and-ink base; colour marks state only.
export const palette = {
  paper: "#F5F2EB",
  surface: "#FBFAF7",
  ink: "#1E1D1A",
  muted: "#6F6B61",
  line: "#D9D3C6",
  control: "#8F887B",
  accent: "#2F5D50",
  accentTint: "#E5EBE6",
  onAccent: "#FBFAF7",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 72,
} as const;

export const radius = { sm: 2, md: 4, capsule: 999 } as const;

const os = process.env.EXPO_OS;
const serif = os === "web" ? "Georgia, 'Times New Roman', serif" : os === "android" ? "serif" : "Georgia";

export const type = {
  display: {
    fontSize: 34,
    lineHeight: 40,
    fontFamily: serif,
    fontWeight: "400",
    color: palette.ink,
    letterSpacing: -0.4,
  },
  title: {
    fontSize: 22,
    lineHeight: 28,
    fontFamily: serif,
    fontWeight: "400",
    color: palette.ink,
  },
  headline: { fontSize: 14, lineHeight: 20, fontWeight: "600", color: palette.ink },
  body: { fontSize: 14, lineHeight: 22, color: palette.ink },
  subhead: { fontSize: 13, lineHeight: 19, color: palette.muted },
  caption: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "600",
    letterSpacing: 1.3,
    textTransform: "uppercase",
    color: palette.muted,
  },
  count: { fontSize: 12, lineHeight: 16, fontVariant: ["tabular-nums"], color: palette.muted },
} as const satisfies Record<string, TextStyle>;

export const focusRing = `0 0 0 2px ${palette.accent}`;

export const layout = { maxWidth: 680 } as const;
