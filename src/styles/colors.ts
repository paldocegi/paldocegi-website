// src/styles/colors.ts

export const COLORS = {
  accent: "#1D4ED8",
  brandGray: "#726F6A",

  black: "#111827",
  darkGray: "#111827",
} as const;

export type AppColors = typeof COLORS;