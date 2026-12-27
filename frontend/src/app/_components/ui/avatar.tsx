import { colorVariants } from "@/constants";
import { AccentColor, BoardRole } from "@/types/boards";
import { AppTooltip } from "@/app/_components/ui/app-tooltip";
import { cn } from "cn";
import Image from "next/image";

interface AvatarUser {
  name: string;
  avatarColor: AccentColor;
  role?: number;
  avatarUrl?: string | null;
}

interface AvatarProps {
  user: AvatarUser;
  className?: string;
  tooltip?: boolean;
}

const getInitials = (name: string) => {
  const words = name.trim().split(/\s+/);

  if (words.length === 0) return "?";

  if (words.length === 1) {
    return Array.from(words[0]).slice(0, 2).join("").toUpperCase();
  }

  const first = Array.from(words[0])[0];
  const last = Array.from(words[words.length - 1])[0];

  return (first + last).toUpperCase();
};

export const Avatar = ({ user, className, tooltip = false }: AvatarProps) => {
  const color =
    colorVariants[user.avatarColor] ?? colorVariants[AccentColor.Indigo];

  const avatar = user.avatarUrl ? (
    <Image
      src={user.avatarUrl}
      alt={user.name}
      width={32}
      height={32}
      className={cn("size-8 rounded-full object-cover", className)}
    />
  ) : (
    <div
      className={cn(
        "size-8 rounded-full flex items-center justify-center text-xs font-medium select-none",
        color,
        className,
      )}
    >
      {getInitials(user.name)}
    </div>
  );

  if (!tooltip) return avatar;

  return (
    <AppTooltip
      label={user.name}
      content={
        <>
          {user.name} &bull;{" "}
          {user.role !== undefined ? BoardRole[user.role] : ""}
        </>
      }
    >
      {avatar}
    </AppTooltip>
  );
};
