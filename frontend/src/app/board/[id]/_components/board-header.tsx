import { BoardAvatar } from "@/app/_components/shared/board-avatar";
import { Button } from "@/app/_components/ui";
import { AvatarGroup } from "@/app/_components/ui/avatarGroup";
import { BoardDescription } from "@/app/board/[id]/_components/board-description";
import { BoardTitle } from "@/app/board/[id]/_components/board-title";
import { Filters } from "@/app/board/[id]/_components/filter-modal/filters";
import { FilterOptions } from "@/app/board/[id]/_components/filter-modal/types";
import { ShareModal } from "@/app/board/[id]/_components/share-modal/share-modal";
import { UpdateBoardRequest } from "@/lib/board-actions";
import {
  BoardMemberWithEmail,
  BoardRole,
  PendingInvites,
} from "@/types/boards";
import { EllipsisIcon } from "lucide-react";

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
  onBoardUpdate: (data: UpdateBoardRequest) => Promise<void>;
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
  onBoardUpdate,
}: BoardHeaderProps) => {
  return (
    <header className="flex flex-col items-center gap-3 p-4 sm:p-6 sm:pb-4 sm:justify-between sm:flex-row">
      <div className="flex w-full min-w-0 items-center">
        <BoardAvatar name={name} color={color} />

        <div className="pl-3 min-w-0">
          <BoardTitle
            name={name}
            onRename={(name) => onBoardUpdate({ name })}
          />

          <div className="flex text-muted-foreground text-sm leading-5">
            <BoardDescription
              description={description}
              onDescriptionChange={(description) =>
                onBoardUpdate({ description })
              }
            />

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
