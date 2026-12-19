import { ReactNode } from "react";

interface InviteTextProps {
  children: ReactNode;
}

export const InviteText = ({ children }: InviteTextProps) => {
  return (
    <p className="text-sm leading-5 text-center text-muted-foreground">
      {children}
    </p>
  );
};
