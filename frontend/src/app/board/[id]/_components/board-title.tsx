"use client";

import { Button } from "@/app/_components/ui";
import { cn } from "cn";
import { useRef, useState, type KeyboardEvent } from "react";

interface BoardTitleProps {
  name: string;
  onRename: (name: string) => Promise<void>;
}

export const BoardTitle = ({ name, onRename }: BoardTitleProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");

  const [value, setValue] = useState(name);

  const cancelledRef = useRef(false);

  const startEditing = () => {
    cancelledRef.current = false;

    setError("");
    setValue(name);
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

    if (cancelledRef.current || !trimmed || trimmed === name) {
      setError("");
      setIsEditing(false);

      return;
    }

    try {
      await onRename(trimmed);
      setError("");
      setIsEditing(false);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Couldn't rename board.",
      );
    }
  };

  return (
    <>
      {isEditing ? (
        <div className="flex flex-col gap-1">
          <input
            autoFocus
            value={value}
            onKeyDown={handleKeyDown}
            aria-label="Board name"
            aria-describedby={error ? "board-name-error" : undefined}
            aria-invalid={!!error}
            onBlur={handleSave}
            onChange={(e) => setValue(e.target.value)}
            maxLength={128}
            className={cn(
              "text-xl font-semibold leading-7 text-foreground",
              "field-sizing-content max-w-full px-1 rounded-md",
              "ring-1! focus-ring",
              error && "ring-destructive!",
            )}
          />

          {error && (
            <p
              id="board-name-error"
              role="alert"
              className="text-xs text-destructive mb-2"
            >
              {error}
            </p>
          )}
        </div>
      ) : (
        <Button
          onClick={startEditing}
          render={<h1 />}
          className="text-xl cursor-text! font-semibold leading-7 truncate text-foreground block px-1 -mx-1 py-0 w-fit max-w-full"
          variant="ghost"
        >
          {name}
        </Button>
      )}
    </>
  );
};
