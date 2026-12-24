"use client";

import { Button } from "@/app/_components/ui";
import { InviteHeader, InviteText } from "@/app/board/invite/_components/ui";
import { InviteIcon } from "@/app/board/invite/_components/ui/invite-icon";
import { useAuth } from "@/providers";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface InviteNotFoundProps {
  responseEmail: string;
  token: string;
}

export const InviteAnotherAccount = ({
  responseEmail,
  token,
}: InviteNotFoundProps) => {
  const { user, accessToken, signOut } = useAuth();

  const isAuth = !!accessToken;

  const router = useRouter();

  const switchAccount = async () => {
    await signOut();
    router.push(
      `/login?next=${encodeURIComponent(`/board/invite?token=${token}`)}`,
    );
  };

  return (
    <>
      <InviteIcon variant={"another"} />

      <div className="flex gap-2 flex-col items-center">
        <InviteHeader>
          {isAuth
            ? "This invite is for another account"
            : "Log in to accept this invite"}
        </InviteHeader>
        <InviteText>
          {isAuth ? (
            <>
              You{"'"}re signed in as {user?.email}. The invite was sent to{" "}
              {responseEmail}.
            </>
          ) : (
            <>
              The invite was sent to {responseEmail}. Log in with that account
              to join the board.
            </>
          )}
        </InviteText>
      </div>

      <div className="flex flex-col gap-2 w-full">
        <Button onClick={switchAccount} className="w-full">
          {isAuth ? "Switch account" : "Log in"}
        </Button>

        <Button
          className="w-full"
          variant="ghost"
          render={<Link href={isAuth ? "/dashboard" : "/"} />}
        >
          {isAuth ? "Go to dashboard" : "Go to home"}
        </Button>
      </div>
    </>
  );
};
