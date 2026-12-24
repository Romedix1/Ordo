import { CancelPendingInvite } from "@/app/board/[id]/_components/share-modal/cancel-pending-invite";
import { PendingInviteContent } from "@/app/board/[id]/_components/share-modal/pending-invite-content";
import { useCountdown } from "@/hooks/useCountdown";
import { cn } from "cn";
import { Mail } from "lucide-react";
import { useState } from "react";

const RESEND_COOLDOWN = 60;
const SUCCESS_DURATION = 4;

interface PendingInviteProps {
  email: string;
  expired: boolean;
  onResend: () => Promise<void>;
  onInviteCancel: () => void;
}

export const PendingInvite = ({
  email,
  expired,
  onResend,
  onInviteCancel,
}: PendingInviteProps) => {
  const {
    timer: cooldownSeconds,
    isRunning: onCooldown,
    starCountdown: startCooldown,
  } = useCountdown(RESEND_COOLDOWN);

  const { isRunning: resendSuccess, starCountdown: showResendSuccess } =
    useCountdown(SUCCESS_DURATION);

  const [isCanceling, setIsCanceling] = useState(false);
  const [renewed, setRenewed] = useState(false);
  const [resending, setResending] = useState(false);

  const isExpired = expired && !renewed;

  const handleResend = async () => {
    setResending(true);

    try {
      await onResend();

      showResendSuccess();
      setRenewed(true);
      startCooldown();
    } finally {
      setResending(false);
    }
  };

  return (
    <li
      className={cn(
        "flex gap-3 py-1.5 items-center",
        isCanceling &&
          "flex-wrap sm:flex-nowrap bg-destructive/8 p-2 rounded-md border-destructive/30 border",
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "size-8 shrink-0 rounded-full flex items-center justify-center border border-dashed border-zinc-500 text-zinc-500",
          isExpired &&
            "text-label-amber-foreground border-label-amber-foreground",
        )}
      >
        <Mail className="size-4" />
      </div>

      {isCanceling ? (
        <CancelPendingInvite
          onConfirm={onInviteCancel}
          onBack={() => setIsCanceling(false)}
        />
      ) : (
        <PendingInviteContent
          email={email}
          resending={resending}
          resendSuccess={resendSuccess}
          expired={isExpired}
          secondsLeft={cooldownSeconds}
          isCountdownRunning={onCooldown}
          onResend={handleResend}
          onCancel={() => setIsCanceling(true)}
        />
      )}
    </li>
  );
};
