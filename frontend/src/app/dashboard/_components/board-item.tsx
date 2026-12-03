import { Button, buttonVariants } from "@/app/_components/ui";
import { AvatarGroup } from "@/app/_components/ui/avatarGroup";
import { BoardAvatar } from "@/app/dashboard/_components/board-avatar";
import { changeBoardDialog } from "@/app/dashboard/_components/change-board-modal";
import { deleteBoardDialog } from "@/app/dashboard/_components/delete-board-modal";
import { BoardMember } from "@/types/boards";
import { Menu } from "@base-ui/react";
import { cn } from "cn";
import { formatDistanceToNow } from "date-fns";
import { EllipsisIcon, Pen, Trash } from "lucide-react";
import Link from "next/link";

export interface BoardItem {
  id: string;
  name: string;
  description: string;
  color: number;
  updatedAt: string;
  members: BoardMember[];
}

const itemClass = (variant: "ghost" | "secondary", extra?: string) =>
  buttonVariants({
    variant,
    className: cn("w-full justify-start text-sm px-3!", extra),
  });

export const BoardItem = ({
  id,
  name,
  description,
  color,
  updatedAt,
  members,
}: BoardItem) => {
  return (
    <Link
      href={`/board/${id}`}
      className={cn(
        "flex flex-col group gap-4 p-4 bg-card border border-border rounded-xl outline-none",
        "hover:border-border-dashed hover:bg-accent/40 hover:duration-300",
        "focus-visible:ring-[3px] ring-ring/50",
        "has-data-popup-open:bg-accent/40 has-data-popup-open:border-border-dashed",
      )}
    >
      <div className="flex gap-3 items-center">
        <div>
          <BoardAvatar firstLetter={name[0]} color={color} />
        </div>
        <div className="w-full flex items-start justify-between">
          <div>
            <h3 className="font-semibold">{name}</h3>
            <p className="text-sm text-muted-foreground">
              6 cards &bull; 4 columns
            </p>
          </div>

          <Menu.Root>
            <Menu.Trigger
              onClick={(e) => e.preventDefault()}
              render={<Button variant="ghost" />}
              className={cn(
                "w-8 h-8 p-0 -mt-1",
                "sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100",
                "focus-visible:opacity-100 data-popup-open:opacity-100",
                "data-popup-open:bg-secondary/80 data-popup-open:text-foreground",
              )}
            >
              <EllipsisIcon />
            </Menu.Trigger>

            <Menu.Portal>
              <Menu.Positioner side="bottom" align="end" sideOffset={6}>
                <Menu.Popup
                  className={cn(
                    "p-1 w-50 rounded-xl bg-card border-border shadow-2xl",
                  )}
                >
                  <Menu.Item
                    onClick={(e) => {
                      e.preventDefault();
                      changeBoardDialog.openWithPayload({
                        id,
                        title: name,
                        description,
                        color,
                      });
                    }}
                    className={itemClass("secondary", "text-foreground")}
                  >
                    <Pen className="w-4 h-4 text-muted-foreground" /> Edit board
                  </Menu.Item>

                  <Menu.Separator className="-mx-1 my-2 h-px bg-border" />

                  <Menu.Item
                    onClick={(e) => {
                      e.preventDefault();
                      deleteBoardDialog.openWithPayload({
                        id,
                        name,
                        columnCount: 6,
                        cardCount: 4,
                      });
                    }}
                    className={itemClass("ghost", "text-destructive!")}
                  >
                    <Trash className="w-4 h-4 text-destructive" /> Delete board
                  </Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <AvatarGroup users={members} />

        <p className="text-xs text-muted-foreground">
          Updated{" "}
          {formatDistanceToNow(new Date(updatedAt), {
            addSuffix: true,
            includeSeconds: true,
          })}
        </p>
      </div>
    </Link>
  );
};
