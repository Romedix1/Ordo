import { Button } from "@/app/_components/ui";
import {
  InviteHeader,
  InviteIcon,
  InviteText,
} from "@/app/board/invite/_components/ui";
import { BoardRole } from "@/types/boards";
import Link from "next/link";

interface InviteViewProps {
  boardId: string;
  boardName: string;
  role: BoardRole;
  owner: string;
  usersCount: number;
}

export const InviteAccepted = ({
  boardId,
  boardName,
  role,
  owner,
  usersCount,
}: InviteViewProps) => {
  const hasMembers = usersCount > 1;

  return (
    <>
      <InviteIcon variant="accepted" />

      <div className="flex flex-col gap-1">
        <InviteHeader className="line-clamp-2 wrap-anywhere">
          You joined {boardName}
        </InviteHeader>

        <InviteText>
          You can now {role === BoardRole.Editor && "add and"} move cards.{" "}
          {owner}{" "}
          {usersCount > 1 &&
            `and ${usersCount === 2 ? `${usersCount - 1} other` : `${usersCount - 1} others`}`}{" "}
          {hasMembers ? "are" : "is"} on this board
        </InviteText>
      </div>

      <Button className="w-full" render={<Link href={`/board/${boardId}`} />}>
        Open board
      </Button>
    </>
  );
};
