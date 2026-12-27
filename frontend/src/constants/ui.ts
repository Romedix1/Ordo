import { AccentColor } from "@/types/boards";

export type BadgeColors =
  | "indigo"
  | "amber"
  | "red"
  | "green"
  | "sky"
  | "violet";

export const colorVariants: Record<AccentColor, string> = {
  [AccentColor.Indigo]: "bg-label-indigo text-label-indigo-foreground",
  [AccentColor.Amber]: "bg-label-amber text-label-amber-foreground",
  [AccentColor.Red]: "bg-label-red text-label-red-foreground",
  [AccentColor.Green]: "bg-label-green text-label-green-foreground",
  [AccentColor.Sky]: "bg-label-sky text-label-sky-foreground",
  [AccentColor.Violet]: "bg-label-violet text-label-violet-foreground",
};

export const colorHEX: Record<BadgeColors, string> = {
  indigo: "#292b3e",
  amber: "#3c331c",
  red: "#3c2629",
  green: "#20382b",
  sky: "#1d323e",
  violet: "#2f2a3f",
};
