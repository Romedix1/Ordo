import { Button } from "@/app/_components/ui";
import { InviteHeader, InviteText } from "@/app/board/invite/_components/ui";
import { InviteIcon } from "@/app/board/invite/_components/ui/invite-icon";
import { useAuth } from "@/providers";
import Link from "next/link";

export const InviteNotFound = () => {
  const { accessToken } = useAuth();

  const isAuth = !!accessToken;

  return (
    <>
      <InviteIcon variant="invalid" />

      <div className="flex gap-2 flex-col items-center">
        <InviteHeader>Invite expired or invalid</InviteHeader>
        <InviteText>
          The link may be old, already used or cancelled. Ask the board owner to
          send a new invite.
        </InviteText>
      </div>

      <Button
        className="w-full"
        render={<Link href={isAuth ? "/dashboard" : "/"} />}
      >
        Go to {isAuth ? "dashboard" : "home"}
      </Button>
    </>
  );
};
