"use client";

import { Button } from "@/app/_components/ui";
import { Tooltip } from "@base-ui/react";
import { cn } from "cn";
import { Plus } from "lucide-react";
import { KeyboardEvent, useRef, useState } from "react";

interface BoardDescriptionProps {
  description: string | null;
  onDescriptionChange: (description: string) => Promise<void>;
}

export const BoardDescription = ({
  description,
  onDescriptionChange,
}: BoardDescriptionProps) => {
  const [value, setValue] = useState(description ?? "");
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");

  const cancelledRef = useRef(false);

  const startEditing = () => {
    cancelledRef.current = false;

    setError("");
    setValue(description ?? "");
    setIsEditing(true);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.currentTarget.blur();
    }

    if (e.key === "Escape") {
      cancelledRef.current = true;
      e.currentTarget.blur();
    }
  };

  const handleSave = async () => {
    const trimmed = value.trim();

    if (cancelledRef.current || trimmed === (description ?? "")) {
      setError("");
      setIsEditing(false);

      return;
    }

    try {
      await onDescriptionChange(trimmed);

      setError("");
      setIsEditing(false);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Couldn't change board description.",
      );
    }
  };

  return (
    <div className="min-w-0">
      {isEditing ? (
        <div className="flex flex-col gap-1 min-w-0">
          <input
            autoFocus
            value={value}
            onKeyDown={handleKeyDown}
            placeholder="Add a description"
            aria-label="Board description"
            aria-describedby={error ? "board-description-error" : undefined}
            aria-invalid={!!error}
            onBlur={handleSave}
            onChange={(e) => setValue(e.target.value)}
            maxLength={2048}
            className={cn(
              "text-sm leading-5 text-foreground placeholder:text-zinc-500",
              "field-sizing-content px-1 rounded-sm",
              "ring-1! focus-ring",
              error && "ring-destructive!",
            )}
          />

          {error && (
            <p
              id="board-description-error"
              role="alert"
              className="text-xs text-destructive"
            >
              {error}
            </p>
          )}
        </div>
      ) : description ? (
        <Tooltip.Provider delay={400}>
          <Tooltip.Root>
            <Tooltip.Trigger
              render={
                <Button
                  onClick={startEditing}
                  render={<p />}
                  variant="ghost"
                  className="text-sm leading-5 cursor-text! truncate text-muted-foreground block px-1 py-0 w-fit max-w-full font-normal"
                />
              }
            >
              {description}
            </Tooltip.Trigger>

            <Tooltip.Portal>
              <Tooltip.Positioner
                side="bottom"
                align="start"
                sideOffset={8}
                className="z-50"
              >
                <Tooltip.Popup className="max-w-80 px-2.5 py-1.5 rounded-md bg-card border border-border text-sm text-foreground whitespace-normal wrap-break-word">
                  {description}
                </Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip.Root>
        </Tooltip.Provider>
      ) : (
        <button
          type="button"
          onClick={startEditing}
          className="text-sm shrink-0 cursor-pointer flex items-center leading-5 text-zinc-500 rounded-sm focus-ring hover:text-muted-foreground focus-visible:text-muted-foreground"
        >
          <Plus className="w-4 h-4" /> Add a description
        </button>
      )}
    </div>
  );
};
