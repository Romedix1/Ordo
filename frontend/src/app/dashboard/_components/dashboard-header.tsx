import { Button } from "@/app/_components/ui";
import { changeBoardDialog } from "@/app/dashboard/_components/change-board-modal";
import { Drawer } from "@base-ui/react";
import { cn } from "cn";
import { Plus } from "lucide-react";

interface DashboardHeaderProps {
  totalBoards: number;
  totalSharedBoards: number;
}

export const DashboardHeader = ({
  totalBoards,
  totalSharedBoards,
}: DashboardHeaderProps) => {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        "xs:flex-row xs:items-center xs:justify-between",
      )}
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-xl leading-7 font-semibold">Your boards</h1>
        <p className="text-sm text-muted-foreground">
          {totalBoards} boards &bull; {totalSharedBoards} shared with you
        </p>
      </div>

      <Drawer.Trigger
        handle={changeBoardDialog}
        render={
          <Button
            className={cn(
              "w-full text-primary-foreground text-sm font-medium",
              "xs:w-fit",
            )}
          />
        }
      >
        <Plus /> New board
      </Drawer.Trigger>
    </div>
  );
};
