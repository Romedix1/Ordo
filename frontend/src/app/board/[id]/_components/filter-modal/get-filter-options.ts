import type {
  DueDateFilter,
  FilterOptions,
} from "@/app/board/[id]/_components/filter-modal/types";
import { BoardDetails, Card, CardLabel, Priority } from "@/types/boards";

const PRIORITY_ORDER = [
  Priority.Urgent,
  Priority.High,
  Priority.Medium,
  Priority.Low,
  Priority.None,
];

const DUE_DATE_ORDER: DueDateFilter[] = [
  "overdue",
  "today",
  "thisWeek",
  "noDate",
];

const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

const endOfWeek = (date: Date) => {
  const daysToSunday = (7 - date.getDay()) % 7;
  const end = startOfDay(date);

  end.setDate(end.getDate() + daysToSunday + 1);

  return end;
};

const getDueDateFilters = (card: Card, now: Date): DueDateFilter[] => {
  if (!card.dueDate) {
    return ["noDate"];
  }

  const due = new Date(card.dueDate);
  const result: DueDateFilter[] = [];

  if (due < now && !card.completedAt) {
    result.push("overdue");
  }

  if (startOfDay(due).getTime() === startOfDay(now).getTime()) {
    result.push("today");
  }

  if (due >= startOfDay(now) && due < endOfWeek(now)) {
    result.push("thisWeek");
  }

  return result;
};

export const getFilterOptions = (
  board: BoardDetails,
  now = new Date(),
): FilterOptions => {
  const cards = board.columns.flatMap((column) => column.cards);

  const labels = new Map<string, { value: CardLabel; count: number }>();
  const memberCounts = new Map<string, number>();
  const priorityCounts = new Map<Priority, number>();
  const dueDateCounts = new Map<DueDateFilter, number>();

  for (const card of cards) {
    for (const label of card.labels) {
      const entry = labels.get(label.id);

      if (entry) {
        entry.count++;
      } else {
        labels.set(label.id, { value: label, count: 1 });
      }
    }

    for (const assignee of card.assignees) {
      memberCounts.set(assignee.id, (memberCounts.get(assignee.id) ?? 0) + 1);
    }

    priorityCounts.set(
      card.priority,
      (priorityCounts.get(card.priority) ?? 0) + 1,
    );

    for (const filter of getDueDateFilters(card, now)) {
      dueDateCounts.set(filter, (dueDateCounts.get(filter) ?? 0) + 1);
    }
  }

  return {
    labels: [...labels.values()].sort((a, b) =>
      a.value.name.localeCompare(b.value.name),
    ),

    members: board.members.map((member) => ({
      value: member,
      count: memberCounts.get(member.id) ?? 0,
    })),

    priorities: PRIORITY_ORDER.map((priority) => ({
      value: priority,
      count: priorityCounts.get(priority) ?? 0,
    })),

    dueDates: DUE_DATE_ORDER.map((dueDate) => ({
      value: dueDate,
      count: dueDateCounts.get(dueDate) ?? 0,
    })),
  };
};
