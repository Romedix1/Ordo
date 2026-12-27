import { Button } from "@/app/_components/ui";
import { Filter } from "lucide-react";
import { ComponentProps } from "react";

export const FilterTrigger = (props: ComponentProps<typeof Button>) => {
  return (
    <Button variant="secondary" className="px-2" aria-label="Filters" {...props}>
      <Filter className="w-5 h-5" />{" "}
      <span className="hidden md:block">Filters</span>
    </Button>
  );
};
