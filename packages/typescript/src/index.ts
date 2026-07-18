export const tokens = {
  color: {
    background: "#F7F4ED",
    surface: "#FFFFFF",
    surfaceSubtle: "#EEE9DF",
    surfaceElevated: "#FFFCF7",
    textPrimary: "#232320",
    textSecondary: "#4B4E49",
    textMuted: "#6C7069",
    border: "#D8D1C4",
    divider: "#E5DED2",
    primaryAction: "#1F5E73",
    secondaryAction: "#2F6F6B",
    focus: "#B7791F",
    success: "#4F7A57",
    warning: "#B7791F",
    error: "#9A4A3F",
    information: "#274B5A",
    correspondence: "#2F6F6B",
    evidence: "#B7791F",
    learning: "#4F7A57",
    memory: "#6A5A3C",
    governance: "#274B5A",
    drift: "#9A4A3F"
  },
  font: {
    primary: "Inter, Source Sans 3, Aptos, system-ui, sans-serif",
    secondary: "Source Serif 4, Charter, Georgia, serif",
    mono: "IBM Plex Mono, SFMono-Regular, Consolas, monospace"
  },
  radius: {
    sm: "0.25rem",
    md: "0.5rem",
    lg: "0.75rem"
  },
  motion: {
    fast: "120ms",
    base: "180ms",
    slow: "280ms",
    standard: "cubic-bezier(0.2, 0, 0, 1)"
  }
} as const;

export const lightTheme = tokens.color;

export const darkTheme = {
  background: "#171715",
  surface: "#22221F",
  surfaceSubtle: "#2B2A26",
  surfaceElevated: "#302F2A",
  textPrimary: "#F5F1E8",
  textSecondary: "#D7D0C4",
  textMuted: "#B8B0A3",
  border: "#514D45",
  divider: "#3C3933",
  primaryAction: "#8CC7D5",
  secondaryAction: "#91C8BE",
  focus: "#F0C36A",
  success: "#9AC49F",
  warning: "#F0C36A",
  error: "#D88A7F",
  information: "#9DBDCF",
  correspondence: "#91C8BE",
  evidence: "#F0C36A",
  learning: "#9AC49F",
  memory: "#D3B98A",
  governance: "#9DBDCF",
  drift: "#D88A7F"
} as const;

export type CorrespondiaColorToken = keyof typeof tokens.color;
export type CorrespondiaTokenRegistry = typeof tokens;

