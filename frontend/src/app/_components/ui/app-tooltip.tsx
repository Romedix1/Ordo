"use client";

import { Tooltip } from "@base-ui/react";
import { cn } from "cn";
import { ReactNode } from "react";

interface AppTooltipProps {
  content: ReactNode;
  children: ReactNode;
  label?: string;
  className?: string;
}

export const AppTooltip = ({
  content,
  children,
  label,
  className,
}: AppTooltipProps) => {
  return (
    <Tooltip.Provider delay={100}>
      <Tooltip.Root>
        <Tooltip.Trigger
          aria-label={label}
          className={cn(
            "outline-none cursor-pointer duration-200 ring-offset-1 ring-offset-none focus-visible:ring-[3px]  focus-visible:ring-ring/50 rounded-full",
            "data-popup-open:ring-2 data-popup-open:ring-primary data-popup-open:ring-offset-background data-popup-open:ring-offset-2",
            className,
          )}
        >
          {children}
        </Tooltip.Trigger>

        <Tooltip.Portal>
          <Tooltip.Positioner sideOffset={14} className="z-50">
            <Tooltip.Popup className="px-2.5 py-1.5 bg-card border-border border text-sm leading-4 font-medium text-foreground">
              <Tooltip.Arrow
                className={cn(
                  "size-2 rotate-45 bg-card border-border",
                  "data-[side=top]:-bottom-1 data-[side=top]:border-r data-[side=top]:border-b",
                )}
              />
              {content}
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
};
