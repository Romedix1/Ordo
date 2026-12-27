"use client";

import { FilterKey } from "@/app/board/[id]/_components/filter-modal/types";
import { usePathname, useSearchParams } from "next/navigation";

export const useFilterParams = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const getValues = (key: FilterKey) => searchParams.get(key)?.split(",") ?? [];

  const updateParam = (key: FilterKey, values: string[]) => {
    const params = new URLSearchParams(searchParams);

    if (values.length > 0) {
      params.set(key, values.join(","));
    } else {
      params.delete(key);
    }

    const query = params.toString();

    window.history.replaceState(
      null,
      "",
      query ? `${pathname}?${query}` : pathname,
    );
  };

  const clearAll = () => window.history.replaceState(null, "", pathname);

  return { getValues, updateParam, clearAll };
};
