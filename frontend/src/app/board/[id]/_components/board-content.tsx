"use client";

import { getFilterOptions } from "@/app/board/[id]/_components/filter-modal/get-filter-options";
import { BoardHeader } from "@/app/board/[id]/_components/board-header";
import {
  getBoardDetails,
  updateBoard,
  UpdateBoardRequest,
} from "@/lib/board-actions";
import { useAuth } from "@/providers";
import { BoardDetails, BoardRole, PendingInvites } from "@/types/boards";
import { useEffect, useState } from "react";

interface BoardContentProps {
  id: string;
}

export const BoardContent = ({ id }: BoardContentProps) => {
  const { accessToken } = useAuth();

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [board, setBoard] = useState<BoardDetails>();
  const [role, setRole] = useState<BoardRole>();

  useEffect(() => {
    if (!accessToken || !id) return;

    async function loadBoard(token: string) {
      setIsLoading(true);
      setError(null);

      try {
        const result = await getBoardDetails(token, id);

        setBoard(result.board);
        setRole(result.userRole);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong. Try again.",
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadBoard(accessToken);
  }, [accessToken, id]);

  if (!board || role === undefined) return null;

  const columnCount = board.columns.length;
  const cardCount = board.columns.reduce(
    (acc, column) => acc + column.cards.length,
    0,
  );

  const updateMembers = (memberId: string) =>
    setBoard(
      (current) =>
        current && {
          ...current,
          members: current.members.filter((m) => m.id !== memberId),
        },
    );

  const updateMemberRole = (memberId: string, role: BoardRole) =>
    setBoard(
      (current) =>
        current && {
          ...current,
          members: current.members.map((member) =>
            member.id === memberId ? { ...member, role } : member,
          ),
        },
    );

  const addInvite = (invite: PendingInvites) =>
    setBoard(
      (current) =>
        current && {
          ...current,
          pendingInvites: [invite, ...current.pendingInvites],
        },
    );

  const removeInvite = (inviteId: string) =>
    setBoard(
      (current) =>
        current && {
          ...current,
          pendingInvites: current.pendingInvites.filter(
            (invite) => invite.id !== inviteId,
          ),
        },
    );

  const handleBoardUpdate = async (data: UpdateBoardRequest) => {
    if (!accessToken) return;

    await updateBoard(accessToken, board.id, data);

    setBoard((current) => current && { ...current, ...data });
  };

  return (
    <>
      <BoardHeader
        id={board.id}
        name={board.name}
        description={board.description}
        color={board.color}
        userRole={role}
        columnCount={columnCount}
        cardCount={cardCount}
        users={board.members}
        filterOptions={getFilterOptions(board)}
        pendingInvites={board.pendingInvites}
        onMemberRemoved={updateMembers}
        onMemberRoleChanged={updateMemberRole}
        onInviteAdded={addInvite}
        onInviteCancelled={removeInvite}
        onBoardUpdate={handleBoardUpdate}
      />
    </>
  );
};
