import { colorVariants } from "@/constants";
import { cn } from "cn";

export interface BoardAvatarProps {
  firstLetter: string;
  color: number;
  size?: "sm" | "base";
}

export const BoardAvatar = ({
  firstLetter,
  color,
  size = "base",
}: BoardAvatarProps) => {
  const colorStyles = Object.values(colorVariants)[color];

  return (
    <div
      className={cn(
        "w-9 h-9 rounded-lg flex items-center justify-center text-[16px] font-semibold",
        colorStyles,
      )}
    >
      {firstLetter}
    </div>
  );
};
