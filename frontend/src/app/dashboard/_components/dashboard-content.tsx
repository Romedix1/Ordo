"use client";

import { BoardItem } from "@/app/dashboard/_components/board-item";
import { ChangeBoardModal } from "@/app/dashboard/_components/change-board-modal";
import { DashboardEmpty } from "@/app/dashboard/_components/dashboard-empty";
import { DashboardHeader } from "@/app/dashboard/_components/dashboard-header";
import { DashboardWithBoards } from "@/app/dashboard/_components/dashboard-with-boards";
import { DeleteBoardModal } from "@/app/dashboard/_components/delete-board-modal";
import { getBoards } from "@/lib/board-actions";
import { useAuth } from "@/providers";
import { cn } from "cn";
import { useEffect, useState } from "react";

export const DashboardContent = () => {
  const { accessToken } = useAuth();

  const [totalBoards, setTotalBoards] = useState<number>(0);
  const [sharedBoards, setSharedBoards] = useState<number>(0);
  const [boards, setBoards] = useState<BoardItem[] | null>(null);

  useEffect(() => {
    async function loadBoards() {
      if (!accessToken) {
        return;
      }

      const result = await getBoards(accessToken);

      if (result) {
        setTotalBoards(result.totalBoardCount);
        setSharedBoards(result.sharedBoardCount);
        setBoards(result.boards);
      }
    }

    loadBoards();
  }, [accessToken]);

  return (
    <div className="flex flex-col gap-4 w-full">
      <DashboardHeader
        totalBoards={totalBoards}
        totalSharedBoards={sharedBoards}
      />

      <ChangeBoardModal />
      <DeleteBoardModal
        onDeleted={(id) => {
          setBoards((prev) => prev?.filter((board) => board.id !== id) ?? null);
          setTotalBoards((n) => n - 1);
        }}
      />

      <section className={cn("py-6 h-full")}>
        {boards && boards.length >= 1 ? (
          <DashboardWithBoards boards={boards} />
        ) : (
          <DashboardEmpty />
        )}
      </section>
    </div>
  );
};
