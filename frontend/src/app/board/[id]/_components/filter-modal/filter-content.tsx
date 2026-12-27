"use client";

import { Avatar, Badge } from "@/app/_components/ui";
import { FilterLabel } from "@/app/board/[id]/_components/filter-modal/filter-label";
import { FilterOption } from "@/app/board/[id]/_components/filter-modal/filter-option";
import { Switch } from "@/app/board/[id]/_components/filter-modal/switch";
import {
  DueDateFilter,
  FilterOptions,
} from "@/app/board/[id]/_components/filter-modal/types";
import { useFilterParams } from "@/app/board/[id]/_components/filter-modal/use-filter-params";
import { Priority } from "@/types/boards";
import { CheckboxGroup, Separator } from "@base-ui/react";

interface FilterContentProps {
  filters: FilterOptions;
}

const priorityLabels: Record<Priority, string> = {
  [Priority.None]: "No priority",
  [Priority.Low]: "Low",
  [Priority.Medium]: "Medium",
  [Priority.High]: "High",
  [Priority.Urgent]: "Urgent",
};

const dueDateLabels: Record<DueDateFilter, string> = {
  overdue: "Overdue",
  today: "Due today",
  thisWeek: "Due this week",
  noDate: "No due date",
};

const FilterSeparator = () => {
  return <Separator className="shrink-0 my-2 w-full h-px bg-border" />;
};

export const FilterContent = ({ filters }: FilterContentProps) => {
  const { getValues, updateParam } = useFilterParams();

  return (
    <div className="flex flex-col gap-2">
      <label className="flex justify-between mt-2 px-4">
        <span className="text-sm">Only my cards</span>

        <Switch
          checked={getValues("mine").includes("1")}
          onCheckedChange={(checked) =>
            updateParam("mine", checked ? ["1"] : [])
          }
        />
      </label>

      {filters.labels.length > 0 && (
        <>
          <FilterSeparator />

          <FilterLabel id="filter-labels">Labels</FilterLabel>

          <CheckboxGroup
            aria-labelledby="filter-labels"
            value={getValues("labels")}
            onValueChange={(values) => updateParam("labels", values)}
          >
            {filters.labels.map(({ value: label, count }) => (
              <FilterOption key={label.id} value={label.id} count={count}>
                <Badge id={label.id} text={label.name} color={label.color} />
              </FilterOption>
            ))}
          </CheckboxGroup>
        </>
      )}

      {filters.members.length > 0 && (
        <>
          <FilterSeparator />

          <FilterLabel id="filter-members">Members</FilterLabel>

          <CheckboxGroup
            aria-labelledby="filter-members"
            value={getValues("members")}
            onValueChange={(values) => updateParam("members", values)}
          >
            {filters.members.map(({ value: member, count }) => (
              <FilterOption key={member.id} value={member.id} count={count}>
                <Avatar user={member} className="size-7" />
                <span>{member.name}</span>
              </FilterOption>
            ))}
          </CheckboxGroup>
        </>
      )}

      {filters.priorities.length > 0 && (
        <>
          <FilterSeparator />

          <FilterLabel id="filter-priorities">Priorities</FilterLabel>

          <CheckboxGroup
            aria-labelledby="filter-priorities"
            value={getValues("priorities")}
            onValueChange={(values) => updateParam("priorities", values)}
          >
            {filters.priorities.map(({ value: priority, count }) => (
              <FilterOption
                key={priority}
                value={String(priority)}
                count={count}
              >
                {priorityLabels[priority]}
              </FilterOption>
            ))}
          </CheckboxGroup>
        </>
      )}

      {filters.dueDates.length > 0 && (
        <>
          <FilterSeparator />

          <FilterLabel id="filter-due-dates">Due date</FilterLabel>

          <CheckboxGroup
            aria-labelledby="filter-due-dates"
            value={getValues("due")}
            onValueChange={(values) => updateParam("due", values)}
          >
            {filters.dueDates.map(({ value: dueDate, count }) => (
              <FilterOption key={dueDate} value={dueDate} count={count}>
                {dueDateLabels[dueDate]}
              </FilterOption>
            ))}
          </CheckboxGroup>
        </>
      )}
    </div>
  );
};
