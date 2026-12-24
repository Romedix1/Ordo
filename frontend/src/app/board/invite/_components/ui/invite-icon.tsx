import { cn } from "cn";
import { Check, CircleAlert, User2, X } from "lucide-react";
import type { ReactNode } from "react";

type IconVariants = "another" | "invalid" | "declined" | "accepted";

interface VariantData {
  icon: ReactNode;
  iconColor: string;
  bgColor: string;
}

interface InviteIconProps {
  variant: IconVariants;
}

export const InviteIcon = ({ variant }: InviteIconProps) => {
  const iconStyles = "size-5.5";

  const iconData: Record<IconVariants, VariantData> = {
    another: {
      icon: <User2 className={cn(iconStyles)} />,
      iconColor: "text-label-amber-foreground",
      bgColor: "bg-label-amber-foreground/10",
    },
    invalid: {
      icon: <CircleAlert className={cn(iconStyles)} />,
      iconColor: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    declined: {
      icon: <X className={cn(iconStyles)} />,
      iconColor: "bg-secondary",
      bgColor: "text-muted-foreground",
    },
    accepted: {
      icon: <Check className={cn(iconStyles)} />,
      iconColor: "text-green-400",
      bgColor: "bg-green-400/10",
    },
  };

  const { icon, iconColor, bgColor } = iconData[variant];

  return (
    <div
      className={cn(
        "size-12 rounded-xl flex items-center justify-center",
        bgColor,
        iconColor,
      )}
    >
      {icon}
    </div>
  );
};
