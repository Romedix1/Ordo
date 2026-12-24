import { Avatar, Button } from "@/app/_components/ui";
import {
  InviteRole,
  RoleSelect,
} from "@/app/board/[id]/_components/share-modal/role-input";
import { BoardMemberWithEmail } from "@/app/board/[id]/_components/share-modal/share-modal";
import { BoardRole } from "@/types/boards";
import { cn } from "cn";
import { useState } from "react";

interface MemberRowProps {
  member: BoardMemberWithEmail;
  role: BoardRole;
  onRoleChange: (role: InviteRole) => void;
  onRemove?: () => void;
}

export const MemberRow = ({
  member,
  role,
  onRoleChange,
  onRemove,
}: MemberRowProps) => {
  const [isDeleting, setIsDeleting] = useState(false);

  return (
    <li className={cn("flex gap-3", isDeleting && "flex-col")}>
      <div className="flex flex-1 min-w-0 gap-3 items-center">
        <Avatar user={member} className="shrink-0" />

        <div className="flex flex-col flex-1 min-w-0">
          <h4 className="truncate">
            {isDeleting ? `Remove ${member.name}?` : member.name}
          </h4>
          <p className="text-muted-foreground truncate">
            {isDeleting ? "They'll lose access to this board." : member.email}
          </p>
        </div>
      </div>

      {isDeleting ? (
        <div className="flex gap-2 shrink-0">
          <Button
            className="w-full"
            variant="ghost"
            onClick={() => setIsDeleting(false)}
          >
            Cancel
          </Button>
          <Button className="w-full" variant="destructive" onClick={onRemove}>
            Remove
          </Button>
        </div>
      ) : role === BoardRole.Owner ? (
        <p className="text-sm text-zinc-500 mr-2">Owner</p>
      ) : (
        <RoleSelect
          value={role}
          onChange={onRoleChange}
          onRemove={onRemove && (() => setIsDeleting(true))}
        />
      )}
    </li>
  );
};
