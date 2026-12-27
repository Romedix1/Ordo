import { colorVariants } from "@/constants";
import { AccentColor } from "@/types/boards";
import { cn } from "cn";
import { ReactNode } from "react";

interface BadgeProps {
  id: string;
  text: ReactNode;
  color?: AccentColor;
}

export const Badge = ({ color = AccentColor.Indigo, text }: BadgeProps) => {
  return (
    <div
      className={cn(
        "px-2 py-1 flex justify-center items-center text-xs font-medium h-fit rounded-[6px]",
        colorVariants[color],
      )}
    >
      {text}
    </div>
  );
};
