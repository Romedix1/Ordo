"use client";

import { BoardAvatar } from "@/app/_components/shared/board-avatar";
import { Modal } from "@/app/_components/shared/modal";
import { Button, ErrorBox, Input, SuccessBox } from "@/app/_components/ui";
import { CloseModalBtn } from "@/app/_components/ui/close-modal-btn";
import { CopyButton } from "@/app/board/[id]/_components/share-modal/copy-button";
import { MemberRow } from "@/app/board/[id]/_components/share-modal/member-row";
import { PendingInvite } from "@/app/board/[id]/_components/share-modal/pending-invite";
import {
  InviteRole,
  RoleSelect,
} from "@/app/board/[id]/_components/share-modal/role-input";
import { ApiError, ValidationError } from "@/lib/auth";
import { deleteMember, updateMemberRole } from "@/lib/board-actions";
import { cancelInvite, inviteUser, resendInvite } from "@/lib/invite-actions";
import { useCountdown } from "@/hooks/useCountdown";
import { useAuth } from "@/providers";
import { SendInviteSchema, SendInviteValues } from "@/schemas/share-board";
import { BoardMember, BoardRole, PendingInvites } from "@/types/boards";
import { Drawer } from "@base-ui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "next/navigation";
import { startTransition, useOptimistic, useState } from "react";
import { useForm } from "react-hook-form";

export interface BoardMemberWithEmail extends BoardMember {
  email: string;
}

interface ShareBoardPayload {
  id: string;
  title: string;
  color: number;
  members: BoardMemberWithEmail[];
  invites: PendingInvites[];
}

export const shareBoardModal = Drawer.createHandle<ShareBoardPayload>();

interface ShareModalProps {
  onMemberRemoved: (memberId: string) => void;
  onMemberRoleChanged: (memberId: string, role: BoardRole) => void;
}

export const ShareModalModal = ({
  onMemberRemoved,
  onMemberRoleChanged,
}: ShareModalProps) => {
  const { accessToken } = useAuth();
  const { id: boardId } = useParams<{ id: string }>();

  const { isRunning: success, starCountdown: showSuccess } = useCountdown(4);

  const [newUserRole, setNewUserRole] = useState<InviteRole>(BoardRole.Editor);

  const [removedIds, setRemovedIds] = useState<string[]>([]);
  const [cancelledInviteIds, setCancelledInviteIds] = useState<string[]>([]);

  const [addedInvites, setAddedInvites] = useState<PendingInvites[]>([]);

  const [memberError, setMemberError] = useState("");
  const [resendError, setResendError] = useState("");
  const [copyError, setCopyError] = useState("");

  const [roles, setRoles] = useState<Record<string, BoardRole>>({});

  const [optimisticRoles, setOptimisticRole] = useOptimistic(
    roles,
    (current, { memberId, role }: { memberId: string; role: BoardRole }) => ({
      ...current,
      [memberId]: role,
    }),
  );

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SendInviteValues>({
    resolver: zodResolver(SendInviteSchema),
    mode: "onTouched",
  });

  const onSubmit = handleSubmit(async (data) => {
    if (!accessToken) return;

    try {
      const invite = await inviteUser(accessToken, {
        boardId,
        email: data.email,
        role: newUserRole,
      });

      setAddedInvites((added) => [...added, invite]);
      reset();
      showSuccess();
    } catch (error) {
      if (error instanceof ValidationError) {
        const message = error.errors.email?.[0];

        setError(message ? "email" : "root", {
          message: message ?? error.message,
        });

        return;
      }

      setError("root", {
        message:
          error instanceof ApiError
            ? error.message
            : "Something went wrong. Try again.",
      });
    }
  });

  const handleDeleteMember = async (memberId: string) => {
    if (!accessToken) return;

    setMemberError("");

    try {
      await deleteMember(accessToken, boardId, memberId);
      setRemovedIds((ids) => [...ids, memberId]);
      onMemberRemoved(memberId);
    } catch (error) {
      setMemberError(
        error instanceof ApiError
          ? error.message
          : "Something went wrong. Try again.",
      );
    }
  };

  const handleCancelInvite = async (inviteId: string) => {
    if (!accessToken) return;

    setMemberError("");

    try {
      await cancelInvite(accessToken, boardId, inviteId);

      setCancelledInviteIds((ids) => [...ids, inviteId]);
    } catch (error) {
      setMemberError(
        error instanceof ApiError
          ? error.message
          : "Something went wrong. Try again.",
      );
    }
  };

  const handleResend = async (inviteId: string) => {
    if (!accessToken) return;

    setResendError("");

    try {
      await resendInvite(accessToken, boardId, inviteId);
    } catch (error) {
      setResendError(
        error instanceof ApiError
          ? error.message
          : "Something went wrong. Try again",
      );

      throw error;
    }
  };

  const handleRoleChange = (
    memberId: string,
    role: InviteRole,
    currentRole: BoardRole,
  ) => {
    if (!accessToken || role === currentRole) return;

    setMemberError("");

    startTransition(async () => {
      setOptimisticRole({ memberId, role });

      try {
        await updateMemberRole(accessToken, boardId, memberId, role);

        setRoles((current) => ({ ...current, [memberId]: role }));
        onMemberRoleChanged(memberId, role);
      } catch (error) {
        setMemberError(
          error instanceof ApiError
            ? error.message
            : "Something went wrong. Try again.",
        );
      }
    });
  };

  const formError =
    errors.root?.message ||
    errors.email?.message ||
    memberError ||
    resendError ||
    copyError;

  return (
    <Modal handle={shareBoardModal}>
      {(board) => {
        if (!board) return null;

        return (
          <>
            <div className="flex justify-between">
              <div className="flex flex-col gap-1.5">
                <Drawer.Title className="text-xl font-semibold">
                  Share board
                </Drawer.Title>

                <div className="flex items-center gap-1.5">
                  <BoardAvatar
                    size="sm"
                    name={board.title}
                    color={board.color}
                  />{" "}
                  <p className="text-sm text-muted-foreground">{board.title}</p>
                </div>
              </div>

              <CloseModalBtn />
            </div>

            <form onSubmit={onSubmit} className="flex flex-col gap-1.5">
              <label
                htmlFor="invite-email"
                className="text-sm font-medium text-foreground"
              >
                Invite people
              </label>

              <div className="flex flex-col sm:flex-row items-start gap-2">
                <Input
                  {...register("email")}
                  id="invite-email"
                  placeholder="email@example.com"
                  className="h-10 pr-26"
                  endAdornment={
                    <RoleSelect value={newUserRole} onChange={setNewUserRole} />
                  }
                />

                <Button
                  disabled={isSubmitting}
                  className="h-10 shrink-0 w-full sm:w-fit"
                  type="submit"
                >
                  Invite
                </Button>
              </div>
            </form>

            {formError && <ErrorBox error={formError} />}

            {success && <SuccessBox message="Invite sent." />}

            <div className="flex flex-col gap-3">
              <h3>People with access</h3>

              <ul className="overflow-y-auto max-h-60 flex flex-col gap-3">
                {board.members
                  .filter((member) => !removedIds.includes(member.id))
                  .map((member) => (
                    <MemberRow
                      key={member.id}
                      member={member}
                      role={optimisticRoles[member.id] ?? member.role}
                      onRoleChange={(role) =>
                        handleRoleChange(
                          member.id,
                          role,
                          optimisticRoles[member.id] ?? member.role,
                        )
                      }
                      onRemove={() => handleDeleteMember(member.id)}
                    />
                  ))}

                {[...board.invites, ...addedInvites]
                  .filter((invite) => !cancelledInviteIds.includes(invite.id))
                  .map((invite) => (
                    <PendingInvite
                      key={invite.id}
                      expired={invite.isExpired}
                      email={invite.email}
                      onResend={() => handleResend(invite.id)}
                      onInviteCancel={() => handleCancelInvite(invite.id)}
                    />
                  ))}
              </ul>
            </div>

            <div className="flex border-t border-border pt-4 gap-3 items-start justify-between">
              <CopyButton setCopyError={setCopyError} />

              <Button onClick={() => shareBoardModal.close()}>Done</Button>
            </div>
          </>
        );
      }}
    </Modal>
  );
};
