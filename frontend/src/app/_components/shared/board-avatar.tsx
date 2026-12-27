import { colorVariants } from "@/constants";
import { AccentColor } from "@/types/boards";
import { cn } from "cn";

export interface BoardAvatarProps {
  name: string;
  color: AccentColor;
  size?: keyof typeof sizes;
}

const sizes = {
  sm: "size-7 text-sm",
  default: "size-9 text-[16px]",
  lg: "size-11 text-xl",
};

export const BoardAvatar = ({
  name,
  color,
  size = "default",
}: BoardAvatarProps) => {
  const colorStyles = colorVariants[color];

  return (
    <div
      className={cn(
        "rounded-lg flex items-center justify-center font-semibold select-none shrink-0",
        colorStyles,
        sizes[size],
      )}
    >
      {name[0]}
    </div>
  );
};
