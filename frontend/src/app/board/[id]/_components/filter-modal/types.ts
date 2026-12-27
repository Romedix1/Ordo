import { BoardMember, CardLabel, Priority } from "@/types/boards";

interface Option<T> {
  value: T;
  count: number;
}

export type DueDateFilter = "overdue" | "today" | "thisWeek" | "noDate";

export type FilterKey = "labels" | "members" | "priorities" | "due" | "mine";

export interface FilterOptions {
  labels: Option<CardLabel>[];
  members: Option<BoardMember>[];
  priorities: Option<Priority>[];
  dueDates: Option<DueDateFilter>[];
}
