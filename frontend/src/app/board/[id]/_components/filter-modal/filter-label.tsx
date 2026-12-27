import { ReactNode } from "react";

interface FilterLabelProps {
  id: string;
  children: ReactNode;
}

export const FilterLabel = ({ id, children }: FilterLabelProps) => {
  return (
    <h3 id={id} className="text-sm font-medium text-zinc-500 px-4">
      {children}
    </h3>
  );
};
