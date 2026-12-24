import { Button } from "@/app/_components/ui";

interface CancelPendingInviteProps {
  onConfirm: () => void;
  onBack: () => void;
}

export const CancelPendingInvite = ({
  onConfirm,
  onBack,
}: CancelPendingInviteProps) => {
  return (
    <>
      <div className="flex flex-col flex-1 min-w-0">
        <h4 className="text-sm font-medium">Cancel invite?</h4>

        <p className="text-xs text-muted-foreground">
          The invite link stops working.
        </p>
      </div>

      <div className="flex gap-2 basis-full sm:basis-auto">
        <Button
          variant="ghost"
          className="flex-1 sm:flex-none"
          onClick={onBack}
          autoFocus
        >
          Keep
        </Button>

        <Button
          variant="destructive"
          className="flex-1 sm:flex-none"
          onClick={onConfirm}
        >
          Cancel invite
        </Button>
      </div>
    </>
  );
};
