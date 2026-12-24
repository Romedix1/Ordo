import { cn } from "cn";

interface SpinnerProps {
  className?: string;
}

export const Spinner = ({ className }: SpinnerProps) => {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "size-3.5 self-center rounded-full border-2 border-muted-foreground/30 border-t-primary animate-spin",
        className,
      )}
    />
  );
};
