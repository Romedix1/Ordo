import { Checkbox } from "@/app/_components/ui";
import { ReactNode } from "react";

interface FilterOptionProps {
  value: string;
  count: number;
  children: ReactNode;
}

export const FilterOption = ({ value, count, children }: FilterOptionProps) => {
  return (
    <label className="flex items-center gap-3 cursor-pointer py-1 text-sm px-4 duration-200 focus-within:bg-secondary hover:bg-secondary">
      <Checkbox value={value} />

      {children}

      <span className="ml-auto text-xs text-zinc-500">{count}</span>
    </label>
  );
};
