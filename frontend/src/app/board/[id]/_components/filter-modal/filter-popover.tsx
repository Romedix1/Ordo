"use client";

import { Modal } from "@/app/_components/shared/modal";
import { Button } from "@/app/_components/ui";
import { BoardMember, BoardRole, PendingInvites } from "@/types/boards";
import { Popover } from "@base-ui/react";
import { Filter } from "lucide-react";

export interface BoardMemberWithEmail extends BoardMember {
  email: string;
}

interface FilterCardsPayload {
  id: string;
  title: string;
  color: number;
  members: BoardMemberWithEmail[];
  invites: PendingInvites[];
}

export const FilterBoardModal = Popover.createHandle<FilterCardsPayload>();

interface FilterModalProps {
  onMemberRemoved: (memberId: string) => void;
  onMemberRoleChanged: (memberId: string, role: BoardRole) => void;
}

export const FilterPopover = () => {
  return (
    <Popover.Root>
      <Popover.Trigger
        render={<Button variant="secondary" className="px-2" />}
        aria-label="Filters"
      >
        <Filter className="w-5 h-5" />{" "}
        <span className="hidden md:block">Filters</span>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Positioner>
          <Popover.Popup></Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
};
