"use client";

import { BoardAvatar } from "@/app/_components/shared/board-avatar";
import { Button, ErrorBox } from "@/app/_components/ui";
import { AvatarGroup } from "@/app/_components/ui/avatarGroup";
import { InviteHeader } from "@/app/board/invite/_components/ui";
import { InviteData } from "@/app/board/invite/page";
import { ApiError } from "@/lib/auth";
import { acceptInvite, declineInvite } from "@/lib/invite-actions";
import { useAuth } from "@/providers";
import { BoardRole } from "@/types/boards";
import { useState } from "react";

interface InviteViewProps {
  data: InviteData;
  token: string;
  onAccept: () => void;
  onDecline: () => void;
}

export const InviteView = ({
  data,
  token,
  onAccept,
  onDecline,
}: InviteViewProps) => {
  const { accessToken } = useAuth();

  const [isDeclining, setIsDeclining] = useState(false);
  const [isAccepting, setIsAccepting] = useState(false);
  const [error, setError] = useState("");

  const membersCount = data.members.length;

  const isSubmitting = isDeclining || isAccepting;

  const handleAccept = async () => {
    if (!accessToken) return;

    setError("");
    setIsAccepting(true);

    try {
      await acceptInvite(token, accessToken);
      onAccept();
    } catch (error) {
      setError(
        error instanceof ApiError
          ? error.message
          : "Something went wrong. Try again.",
      );

      setIsAccepting(false);
    }
  };

  const handleDecline = async () => {
    if (!accessToken) return;

    setError("");
    setIsDeclining(true);

    try {
      await declineInvite(token, accessToken);
      onDecline();
    } catch (error) {
      setError(
        error instanceof ApiError
          ? error.message
          : "Something went wrong. Try again.",
      );

      setIsDeclining(false);
    }
  };

  return (
    <>
      <BoardAvatar size="lg" name={data.boardName} color={data.boardColor} />

      <div className="flex flex-col gap-1">
        <p className="text-muted-foreground">
          <span className="font-medium text-foreground">{data.ownerName}</span>{" "}
          invited you to
        </p>

        <InviteHeader className="line-clamp-2 wrap-anywhere">
          {data.boardName}
        </InviteHeader>
      </div>

      <div className="flex gap-3 items-center">
        <AvatarGroup users={data.members} />
        <p className="text-sm text-muted-foreground">
          {membersCount} {membersCount === 1 ? `member` : `members`}
        </p>
        <p className="text-zinc-500" aria-hidden="true">
          &bull;
        </p>
        <div className="px-3 py-2 rounded-md bg-secondary text-xs font-medium">
          {data.role !== undefined ? BoardRole[data.role] : ""}
        </div>
      </div>

      <div className="flex flex-col gap-2 w-full">
        <Button onClick={handleAccept} disabled={isSubmitting}>
          {isAccepting ? "Joining..." : "Join board"}
        </Button>
        <Button onClick={handleDecline} disabled={isSubmitting} variant="ghost">
          {isDeclining ? "Declining..." : "Decline"}
        </Button>

        {error && <ErrorBox error={error} />}
      </div>
    </>
  );
};
