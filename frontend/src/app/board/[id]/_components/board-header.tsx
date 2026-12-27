import { BoardAvatar } from "@/app/_components/shared/board-avatar";
import { Button } from "@/app/_components/ui";
import { AvatarGroup } from "@/app/_components/ui/avatarGroup";
import { Filters } from "@/app/board/[id]/_components/filter-modal/filters";
import { FilterOptions } from "@/app/board/[id]/_components/filter-modal/types";
import { ShareModal } from "@/app/board/[id]/_components/share-modal/share-modal";
import {
  BoardMemberWithEmail,
  BoardRole,
  PendingInvites,
} from "@/types/boards";
import { Drawer } from "@base-ui/react";
import { cn } from "cn";
import { EllipsisIcon, Plus } from "lucide-react";

interface BoardHeaderProps {
  id: string;
  name: string;
  description: string | null;
  userRole: BoardRole;
  color: number;
  columnCount: number;
  cardCount: number;
  pendingInvites: PendingInvites[];
  users: BoardMemberWithEmail[];
  filterOptions: FilterOptions;
  onMemberRemoved: (memberId: string) => void;
  onMemberRoleChanged: (memberId: string, role: BoardRole) => void;
  onInviteAdded: (invite: PendingInvites) => void;
  onInviteCancelled: (inviteId: string) => void;
}

export const BoardHeader = ({
  id,
  name,
  description,
  color,
  columnCount,
  userRole,
  cardCount,
  pendingInvites,
  users,
  filterOptions,
  onMemberRemoved,
  onMemberRoleChanged,
  onInviteAdded,
  onInviteCancelled,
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
              <p className={cn("truncate")}>{description}</p>
            ) : (
              <Drawer.Root>
                <Drawer.Trigger className="text-sm shrink-0 flex items-center leading-5 text-zinc-500 rounded-sm focus-ring hover:text-muted-foreground focus-visible:text-muted-foreground">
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
          <Filters filters={filterOptions} />

          {userRole === BoardRole.Owner && (
            <ShareModal
              board={{
                id,
                title: name,
                color,
                members: users,
                invites: pendingInvites,
              }}
              onMemberRemoved={onMemberRemoved}
              onMemberRoleChanged={onMemberRoleChanged}
              onInviteAdded={onInviteAdded}
              onInviteCancelled={onInviteCancelled}
            />
          )}

          <Button variant="ghost" className="px-2">
            <EllipsisIcon className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};
