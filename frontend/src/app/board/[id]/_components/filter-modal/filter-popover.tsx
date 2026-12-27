"use client";

import { Button } from "@/app/_components/ui";
import { FilterContent } from "@/app/board/[id]/_components/filter-modal/filter-content";
import { FilterTrigger } from "@/app/board/[id]/_components/filter-modal/filter-trigger";
import { FilterOptions } from "@/app/board/[id]/_components/filter-modal/types";
import { useFilterParams } from "@/app/board/[id]/_components/filter-modal/use-filter-params";
import { Popover } from "@base-ui/react";
import { useCloseOnBreakpoint } from "@/hooks/useCloseOnBreakpoint";
import { useState } from "react";

interface FilterPopoverProps {
  filters: FilterOptions;
}

export const FilterPopover = ({ filters }: FilterPopoverProps) => {
  const { clearAll } = useFilterParams();

  const [open, setOpen] = useState(false);

  useCloseOnBreakpoint(setOpen, "mobile");

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger render={<FilterTrigger />} />

      <Popover.Portal>
        <Popover.Positioner
          side="bottom"
          align="end"
          sideOffset={10}
          className="z-60"
        >
          <Popover.Popup className="w-70 max-h-84 overflow-y-auto py-3 bg-card border-border border flex flex-col gap-2 rounded-xl">
            <div className="flex justify-between px-4">
              <Popover.Title className="text-sm font-semibold">
                Filters
              </Popover.Title>

              <Button
                variant="link"
                onClick={clearAll}
                className="text-sm font-medium"
              >
                Clear all
              </Button>
            </div>

            <FilterContent filters={filters} />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
};
