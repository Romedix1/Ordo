import { cn } from "cn";
import { ReactNode } from "react";

interface InviteHeaderProps {
  children: ReactNode;
  className?: string;
}

export const InviteHeader = ({ children, className }: InviteHeaderProps) => {
  return (
    <h1 className={cn("text-2xl font-semibold leading-8 text-center", className)}>
      {children}
    </h1>
  );
};
