import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "cn";

interface SwitchProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
}

export const Switch = ({
  checked,
  onCheckedChange,
  className,
}: SwitchProps) => {
  return (
    <SwitchPrimitive.Root
      checked={checked}
      onCheckedChange={(checked) => onCheckedChange?.(checked)}
      className={cn(
        "flex items-center shrink-0 h-5 w-9 px-0.75 rounded-full cursor-pointer duration-200",
        "bg-zinc-700 hover:bg-[#52525b]",
        "data-checked:bg-primary data-checked:hover:bg-[#a5b4fc]",
        "focus-ring ring-offset-2 ring-offset-card",
        className,
      )}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          "size-3.5 rounded-full bg-white transition-transform duration-200",
          "data-checked:translate-x-4 data-checked:bg-background",
        )}
      />
    </SwitchPrimitive.Root>
  );
};
