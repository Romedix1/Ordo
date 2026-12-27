import { FilterDrawer } from "@/app/board/[id]/_components/filter-modal/filter-drawer";
import { FilterPopover } from "@/app/board/[id]/_components/filter-modal/filter-popover";
import { FilterOptions } from "@/app/board/[id]/_components/filter-modal/types";

interface FiltersProps {
  filters: FilterOptions;
}

export const Filters = ({ filters }: FiltersProps) => {
  return (
    <>
      <div className="hidden sm:block">
        <FilterPopover filters={filters} />
      </div>

      <div className="sm:hidden">
        <FilterDrawer filters={filters} />
      </div>
    </>
  );
};
