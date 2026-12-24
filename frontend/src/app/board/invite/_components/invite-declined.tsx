import { Button } from "@/app/_components/ui";
import {
  InviteHeader,
  InviteIcon,
  InviteText,
} from "@/app/board/invite/_components/ui";
import Link from "next/link";

interface InviteViewProps {
  boardName: string;
}

export const InviteDeclined = ({ boardName }: InviteViewProps) => {
  return (
    <>
      <InviteIcon variant="declined" />

      <div className="flex flex-col gap-1">
        <InviteHeader>Invite declined</InviteHeader>

        <InviteText>
          You won{"'"}t be added to {boardName}. The owner can invite you again.
        </InviteText>
      </div>

      <Button className="w-full" render={<Link href={"/dashboard"} />}>
        Go to dashboard
      </Button>
    </>
  );
};
