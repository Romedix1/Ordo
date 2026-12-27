export enum AccentColor {
  Indigo = 0,
  Amber = 1,
  Red = 2,
  Green = 3,
  Sky = 4,
  Violet = 5,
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
  avatarColor: AccentColor;
}

export interface BoardMember extends UserSummary {
  role: BoardRole;
}

export interface BoardMemberWithEmail extends BoardMember {
  email: string;
}

export interface BoardSummary {
  id: string;
  name: string;
  description: string | null;
  color: AccentColor;
  updatedAt: string;
  members: BoardMember[];
}

export interface GetBoardsResponse {
  totalBoardCount: number;
  sharedBoardCount: number;
  boards: BoardSummary[];
}

export interface CardLabel {
  id: string;
  name: string;
  color: AccentColor;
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
  color: AccentColor;
  position: number;
  cards: Card[];
}

export interface PendingInvites {
  id: string;
  email: string;
  isExpired: boolean;
}
export interface BoardDetails {
  id: string;
  name: string;
  description: string | null;
  color: AccentColor;
  members: BoardMemberWithEmail[];
  columns: Column[];
  pendingInvites: PendingInvites[];
}

export interface GetBoardDetailsResponse {
  board: BoardDetails;
  userRole: BoardRole;
}
