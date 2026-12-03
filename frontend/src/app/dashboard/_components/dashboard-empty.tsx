import { Button } from "@/app/_components/ui";
import { changeBoardDialog } from "@/app/dashboard/_components/change-board-modal";
import { Drawer } from "@base-ui/react";
import { cn } from "cn";
import { Plus } from "lucide-react";
import Image from "next/image";

export const DashboardEmpty = () => {
  return (
    <div
      className={cn(
        "h-full",
        "flex flex-col items-center justify-center gap-4 px-4",
        "border border-dashed border-border-dashed rounded-xl",
      )}
    >
      <Image src="logo.svg" width={48} height={48} alt="Logo" />

      <div className="flex flex-col items-center gap-1">
        <h2 className={cn("font-semibold w-fit", "sm:text-lg")}>
          No boards yet
        </h2>
        <p
          className={cn(
            "text-sm text-muted-foreground text-center",
            "sm:text-base",
          )}
        >
          Create your first board to start organizing
        </p>
      </div>

      <Drawer.Trigger
        handle={changeBoardDialog}
        render={<Button className={cn("w-full", "xs:w-fit sm:px-5")} />}
      >
        <Plus /> Create board
      </Drawer.Trigger>
    </div>
  );
};
