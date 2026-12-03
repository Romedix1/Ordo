"use client";

import { Modal } from "@/app/_components/shared/modal";
import { Button, ErrorBox } from "@/app/_components/ui";
import { deleteBoard } from "@/lib/board-actions";
import { useAuth } from "@/providers";
import { Drawer } from "@base-ui/react";
import { useState } from "react";

type DeleteBoardPayload = {
  id: string;
  name: string;
  columnCount: number;
  cardCount: number;
};

export const deleteBoardDialog = Drawer.createHandle<DeleteBoardPayload>();

interface DeleteBoardModalProps {
  onDeleted: (id: string) => void;
}

export const DeleteBoardModal = ({ onDeleted }: DeleteBoardModalProps) => (
  <Modal handle={deleteBoardDialog}>
    {(board) =>
      board && (
        <DeleteBoardContent
          key={board.id}
          board={board}
          onDeleted={onDeleted}
        />
      )
    }
  </Modal>
);

const DeleteBoardContent = ({
  board,
  onDeleted,
}: { board: DeleteBoardPayload } & DeleteBoardModalProps) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { accessToken } = useAuth();

  const handleDelete = async () => {
    setIsDeleting(true);
    setError(null);

    if (!accessToken) return;

    try {
      await deleteBoard(accessToken, board.id);

      onDeleted(board.id);
      deleteBoardDialog.close();
    } catch (error) {
      if (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong. Try again.",
        );
      }
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <Drawer.Title className="text-lg leading-7 font-semibold">
        Delete board {`"${board.name}"`}
      </Drawer.Title>
      <Drawer.Description className="text-sm leading-5 text-muted-foreground">
        This removes {board.columnCount} columns and {board.cardCount} cards
        with their comments. You can{"'"}t undo this.
      </Drawer.Description>

      {error && <ErrorBox error={error} />}

      <div className="flex justify-end gap-2">
        <Drawer.Close
          disabled={isDeleting}
          autoFocus
          render={<Button variant="ghost" />}
        >
          Cancel
        </Drawer.Close>
        <Button
          disabled={isDeleting}
          variant="destructive"
          onClick={handleDelete}
        >
          Delete
        </Button>
      </div>
    </>
  );
};
