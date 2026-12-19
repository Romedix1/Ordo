import { BoardItem } from "@/app/dashboard/_components/board-item";
import { BoardSummary } from "@/types/boards";

interface DashboardWithBoardsProps {
  boards: BoardSummary[];
}

export const DashboardWithBoards = ({ boards }: DashboardWithBoardsProps) => {
  return (
    <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(min(320px,100%),1fr))]">
      {boards.map((board) => {
        return <BoardItem key={`board-${board.id}`} {...board} />;
      })}
    </div>
  );
};
