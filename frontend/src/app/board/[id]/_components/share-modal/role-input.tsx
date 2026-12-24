"use client";

import { BoardRole } from "@/types/boards";
import { Select } from "@base-ui/react";
import { cn } from "cn";
import { Check, ChevronDown, Trash } from "lucide-react";

export type InviteRole = BoardRole.Editor | BoardRole.Viewer;

const REMOVE_ACCESS = "remove-access";

interface RoleSelectProps {
  value: InviteRole;
  onChange: (role: InviteRole) => void;
  onRemove?: () => void;
  disabled?: boolean;
}

const roleOptions: { label: string; value: InviteRole; description: string }[] =
  [
    {
      label: "Can edit",
      value: BoardRole.Editor,
      description: "Add, move and edit cards",
    },
    {
      label: "Can view",
      value: BoardRole.Viewer,
      description: "See the board, no changes",
    },
  ];

const itemClass =
  "flex items-start justify-between gap-2 p-3 rounded-md cursor-pointer outline-none data-highlighted:bg-secondary";

export const RoleSelect = ({
  value,
  onChange,
  onRemove,
  disabled = false,
}: RoleSelectProps) => {
  return (
    <Select.Root<InviteRole | typeof REMOVE_ACCESS>
      disabled={disabled}
      items={roleOptions}
      value={value}
      onValueChange={(newValue) => {
        if (newValue === null) return;

        if (newValue === REMOVE_ACCESS) {
          onRemove?.();
          return;
        }

        onChange(newValue);
      }}
    >
      <Select.Trigger
        className={cn(
          "flex items-center gap-1 shrink-0 h-8 mr-1 pl-2.5 pr-1.5 rounded-md",
          "text-sm text-muted-foreground cursor-pointer duration-200 focus-ring",
          "hover:bg-secondary hover:text-foreground",
          "data-popup-open:bg-secondary data-popup-open:text-foreground",
        )}
      >
        <Select.Value />

        <Select.Icon className="transition-transform duration-200 data-popup-open:rotate-180">
          <ChevronDown className="size-4" />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Positioner
          alignItemWithTrigger={false}
          side="bottom"
          align="end"
          sideOffset={6}
          alignOffset={-4}
          className="z-60 select-none"
        >
          <Select.Popup className="min-w-60 p-1 rounded-xl border border-border bg-card">
            <Select.List>
              {roleOptions.map(({ label, value, description }) => (
                <Select.Item key={value} value={value} className={itemClass}>
                  <Select.ItemText className="flex flex-col gap-2">
                    <span className="text-sm">{label}</span>
                    <span className="text-xs leading-4 text-muted-foreground">
                      {description}
                    </span>
                  </Select.ItemText>

                  <Select.ItemIndicator className="text-primary">
                    <Check className="size-5" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}

              {onRemove && (
                <>
                  <Select.Separator className="my-1 h-px bg-border" />

                  <Select.Item
                    value={REMOVE_ACCESS}
                    className={cn(
                      itemClass,
                      "justify-start text-sm text-destructive data-highlighted:bg-destructive/10",
                    )}
                  >
                    <Trash className="size-5" />
                    Remove access
                  </Select.Item>
                </>
              )}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
};
