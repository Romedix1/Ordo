import { colorVariants } from "@/constants";
import { cn } from "cn";

export interface BoardAvatarProps {
  name: string;
  color: number;
  size?: "sm" | "base";
}

export const BoardAvatar = ({
  name,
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
      {name[0]}
    </div>
  );
};
