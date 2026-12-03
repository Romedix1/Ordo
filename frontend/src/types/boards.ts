import { BoardItem } from "@/app/dashboard/_components/board-item";

export interface GetBoardsResponse {
  totalBoardCount: number;
  sharedBoardCount: number;
  boards: BoardItem[];
}

export interface BoardMember {
  name: string;
  avatarColor: number;
}
