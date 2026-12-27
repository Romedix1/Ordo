"use client";

import { Modal } from "@/app/_components/shared/modal";
import { Button } from "@/app/_components/ui";
import { FilterContent } from "@/app/board/[id]/_components/filter-modal/filter-content";
import { FilterTrigger } from "@/app/board/[id]/_components/filter-modal/filter-trigger";
import { FilterOptions } from "@/app/board/[id]/_components/filter-modal/types";
import { useFilterParams } from "@/app/board/[id]/_components/filter-modal/use-filter-params";
import { Drawer } from "@base-ui/react";
import { useCloseOnBreakpoint } from "@/hooks/useCloseOnBreakpoint";
import { useState } from "react";

interface FilterDrawerProps {
  filters: FilterOptions;
}

export const FilterDrawer = ({ filters }: FilterDrawerProps) => {
  const { clearAll } = useFilterParams();
  const [open, setOpen] = useState(false);

  useCloseOnBreakpoint(setOpen, "desktop");

  return (
    <Modal trigger={<FilterTrigger />} open={open} onOpenChange={setOpen}>
      {() => (
        <>
          <div className="flex justify-between items-center">
            <Drawer.Title className="text-xl font-semibold">
              Filters
            </Drawer.Title>

            <Button
              variant="link"
              onClick={clearAll}
              className="text-sm font-medium"
            >
              Clear all
            </Button>
          </div>

          <div className="-mx-4 overflow-y-auto">
            <FilterContent filters={filters} />
          </div>

          <Drawer.Close render={<Button className="mt-2" />}>
            Show cards
          </Drawer.Close>
        </>
      )}
    </Modal>
  );
};
