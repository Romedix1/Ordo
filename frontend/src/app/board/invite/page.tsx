"use client";

import { Logo } from "@/app/_components/ui";
import { InviteAccepted } from "@/app/board/invite/_components/invite-accepted";
import { InviteAnotherAccount } from "@/app/board/invite/_components/invite-another-account";
import { InviteDeclined } from "@/app/board/invite/_components/invite-declined";
import { InviteNotFound } from "@/app/board/invite/_components/invite-not-found";
import { InviteSkeleton } from "@/app/board/invite/_components/invite-skeleton";
import { InviteView } from "@/app/board/invite/_components/invite-view";
import { ApiError } from "@/lib/auth";
import { getInvite } from "@/lib/invite-actions";
import { useAuth } from "@/providers";
import { AccentColor, BoardRole, UserSummary } from "@/types/boards";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

type InviteStatus =
  | "loading"
  | "ready"
  | "declined"
  | "accepted"
  | "expired"
  | "not-found"
  | "wrong-account"
  | "unauthorized";

export interface InviteData {
  ownerName: string;
  boardName: string;
  boardId: string;
  boardColor: AccentColor;
  members: UserSummary[];
  role: BoardRole;
}

function InviteContent() {
  const { accessToken, loading: authLoading } = useAuth();

  const [status, setStatus] = useState<InviteStatus>("loading");
  const [inviteData, setInviteData] = useState<InviteData>();
  const [redactedEmail, setRedactedEmail] = useState("");

  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  useEffect(() => {
    if (authLoading) return;

    const loadInvite = async () => {
      setStatus("loading");

      try {
        if (!token) {
          setStatus("not-found");
          return;
        }

        const response = await getInvite(token, accessToken ?? undefined);

        setInviteData(response);
        setStatus("ready");
      } catch (error) {
        if (error instanceof ApiError) {
          const data = error.data as { redactedEmail?: string };

          if (error.status === 404) {
            setStatus("not-found");
            return;
          }
          if (error.status === 401 || error.status === 403) {
            setRedactedEmail(data?.redactedEmail ?? "another email");
            setStatus("wrong-account");
            return;
          }
        }
        setStatus("unauthorized");
      }
    };

    loadInvite();
  }, [accessToken, authLoading, token]);

  const currentView = () => {
    switch (status) {
      case "loading":
        return <InviteSkeleton />;
      case "not-found":
        return <InviteNotFound />;
      case "wrong-account":
        return (
          <InviteAnotherAccount
            responseEmail={redactedEmail}
            token={token ?? ""}
          />
        );
    }

    if (!inviteData) return <InviteNotFound />;

    switch (status) {
      case "ready":
        return (
          <InviteView
            data={inviteData}
            token={token ?? ""}
            onAccept={() => setStatus("accepted")}
            onDecline={() => setStatus("declined")}
          />
        );
      case "accepted":
        return (
          <InviteAccepted
            boardId={inviteData.boardId}
            boardName={inviteData.boardName}
            role={inviteData.role}
            owner={inviteData.ownerName}
            usersCount={inviteData.members.length}
          />
        );
      case "declined":
        return <InviteDeclined boardName={inviteData.boardName} />;
    }
  };

  return currentView();
}

export default function BoardInvitePage() {
  return (
    <main className="flex px-4 sm:px-0 items-center flex-col my-64 w-full">
      <div className="flex justify-center">
        <Logo />
      </div>

      <section className="max-w-100 w-full items-center p-4 sm:p-8 flex flex-col gap-5 mt-8 bg-card border border-border rounded-2xl">
        <Suspense fallback={<InviteSkeleton />}>
          <InviteContent />
        </Suspense>
      </section>
    </main>
  );
}
