import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";

export interface RadioOption {
  value: string;
  color?: string;
}

interface InputProps {
  options: RadioOption[];
  label?: string;
  error?: string;
}

export const RadioInput = ({
  options,
  label,
  className,
  ...props
}: React.ComponentProps<"input"> & InputProps) => {
  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <p className="flex items-center justify-between text-sm font-medium text-foreground">
          {label}
        </p>
      )}

      <div className="flex gap-3">
        {options.map((option) => {
          return (
            <label
              style={
                option.color ? { backgroundColor: option.color } : undefined
              }
              htmlFor={`board-color-${option.value}`}
              key={`color-${option.value}`}
              className={cn(
                `w-7 h-7 rounded-lg cursor-pointer`,
                "has-checked:ring-2 has-checked:ring-ring has-checked:ring-offset-3 has-checked:ring-offset-card",
                "has-focus-visible:ring-2 has-focus-visible:ring-ring/50 has-focus-visible:ring-offset-2",
              )}
            >
              <InputPrimitive
                id={`board-color-${option.value}`}
                name="board-color"
                type="radio"
                data-slot="input"
                value={option.value}
                className={cn("sr-only", className)}
                {...props}
              />
            </label>
          );
        })}
      </div>
    </div>
  );
};
