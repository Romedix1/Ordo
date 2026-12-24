"use client";

import { Button } from "@/app/_components/ui";
import { Spinner } from "@/app/_components/ui/spinner";
import { cn } from "cn";
import { Check, Clock, X } from "lucide-react";

interface PendingInviteContentProps {
  email: string;
  resending: boolean;
  expired: boolean;
  resendSuccess: boolean;
  secondsLeft: number;
  isCountdownRunning: boolean;
  onResend: () => void;
  onCancel: () => void;
}

export const PendingInviteContent = ({
  email,
  resending,
  expired,
  resendSuccess,
  secondsLeft,
  isCountdownRunning,
  onResend,
  onCancel,
}: PendingInviteContentProps) => {
  const renderResendStatus = () => {
    if (resending) {
      return (
        <div className="flex items-baseline gap-1.5">
          <Spinner className="self-center" />
          <span className="text-muted-foreground text-xs">Sending...</span>
        </div>
      );
    }
    if (resendSuccess) {
      return (
        <p className="text-label-green-foreground ml-1 flex text-sm items-baseline gap-1">
          <Check className="size-3.5 self-center" /> Sent
        </p>
      );
    }
    return (
      <button
        disabled={isCountdownRunning}
        onClick={onResend}
        type="button"
        className={cn(
          "text-xs px-1 -ml-1 font-medium rounded-md duration-200 underline-offset-4 focus-ring text-primary",
          "enabled:cursor-pointer enabled:hover:underline enabled:hover:text-primary/90",
          "disabled:text-zinc-500",
        )}
      >
        {isCountdownRunning ? `Resend in ${secondsLeft}` : "Resend"}
      </button>
    );
  };

  return (
    <>
      <div className="flex flex-col flex-1 min-w-0">
        <h4 className="truncate">{email}</h4>

        <div className="flex items-baseline gap-1.5">
          {expired ? (
            <p className="text-label-amber-foreground flex text-sm items-baseline gap-1">
              <Clock className="size-3.5 self-center" /> Invite expired
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">Invite sent</p>
          )}
          <div className="flex items-baseline gap-0.5">
            <p className="text-sm text-zinc-500" aria-hidden="true">
              &bull;
            </p>
          </div>

          {renderResendStatus()}
        </div>
      </div>

      <Button
        variant="ghost"
        className="size-8 p-0 shrink-0 mr-2"
        aria-label={`Cancel invite for ${email}`}
        onClick={onCancel}
      >
        <X />
      </Button>
    </>
  );
};
