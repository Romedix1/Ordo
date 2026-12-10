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

export enum BoardRole {
  Owner = 0,
  Viewer = 1,
  Editor = 2,
}

export enum Priority {
  None = 0,
  Low = 1,
  Medium = 2,
  High = 3,
  Urgent = 4,
}

export interface UserSummary {
  id: string;
  name: string;
  avatarColor: number;
}

export interface BoardDetailsMember {
  userId: string;
  name: string;
  avatarColor: number;
  role: BoardRole;
}

export interface CardLabel {
  id: string;
  name: string;
  color: number;
}

export interface Card {
  id: string;
  name: string;
  description: string | null;
  position: number;
  priority: Priority;
  dueDate: string | null;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
  createdBy: UserSummary | null;
  assignees: UserSummary[];
  labels: CardLabel[];
  commentCount: number;
}

export interface Column {
  id: string;
  title: string;
  color: number;
  position: number;
  cards: Card[];
}

export interface BoardDetails {
  id: string;
  name: string;
  description: string | null;
  color: number;
  members: BoardDetailsMember[];
  columns: Column[];
}

export interface GetBoardDetailsResponse {
  board: BoardDetails;
  userRole: BoardRole;
}
