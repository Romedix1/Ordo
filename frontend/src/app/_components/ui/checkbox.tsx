import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { cn } from "cn";
import { Check } from "lucide-react";

interface CheckboxProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  value?: string;
  className?: string;
}

export const Checkbox = ({ className, ...props }: CheckboxProps) => {
  return (
    <CheckboxPrimitive.Root
      {...props}
      className={cn(
        "flex items-center justify-center shrink-0 size-4.5 rounded-sm",
        "border border-zinc-600 duration-200",
        "data-checked:bg-primary data-checked:border-primary",
        "focus-ring",
        className,
      )}
    >
      <CheckboxPrimitive.Indicator className="text-background">
        <Check className="size-3.5" strokeWidth={3} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
};
