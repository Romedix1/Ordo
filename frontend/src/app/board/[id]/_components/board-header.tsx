import { BoardAvatar } from "@/app/_components/shared/board-avatar";
import { Button } from "@/app/_components/ui";
import { AvatarGroup } from "@/app/_components/ui/avatarGroup";
import { BoardMember, BoardRole } from "@/types/boards";
import { Drawer } from "@base-ui/react";
import { cn } from "cn";
import { EllipsisIcon, Filter, Plus } from "lucide-react";

interface BoardHeaderProps {
  name: string;
  description: string | null;
  userRole: BoardRole;
  color: number;
  columnCount: number;
  cardCount: number;
  users: BoardMember[];
}

export const BoardHeader = ({
  name,
  description,
  color,
  columnCount,
  cardCount,
  users,
}: BoardHeaderProps) => {
  return (
    <header className="flex flex-col items-center gap-3 p-4 sm:p-6 sm:pb-4 sm:justify-between sm:flex-row">
      <div className="flex w-full items-center">
        <BoardAvatar name={name} color={color} />

        <div className="pl-3">
          <Button
            render={<h1 />}
            className="text-xl font-semibold leading-7 truncate text-foreground block p-0 w-fit"
            variant="ghost"
          >
            {name}
          </Button>

          <div className="flex text-muted-foreground text-sm leading-5">
            {description ? (
              <p className={cn(" truncate")}>{description}</p>
            ) : (
              <Drawer.Root>
                <Drawer.Trigger className="text-sm shrink-0 flex items-center leading-5 text-zinc-500 rounded-sm outline-none hover:text-muted-foreground focus-visible:text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50">
                  <Plus className="w-4 h-4" /> Add a description
                </Drawer.Trigger>
              </Drawer.Root>
            )}
            <p className="hidden sm:ml-1 sm:block shrink-0">
              &bull; {cardCount} cards &bull; {columnCount} columns
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between w-full sm:justify-end sm:gap-2">
        <AvatarGroup users={users} tooltip={true} />

        <div className="flex gap-2">
          <Button aria-label="Filters" variant="secondary" className="px-2">
            <Filter className="w-5 h-5" />{" "}
            <span className="hidden md:block">Filters</span>
          </Button>
          <Button>Share</Button>
          <Button variant="ghost" className="px-2">
            <EllipsisIcon className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};
