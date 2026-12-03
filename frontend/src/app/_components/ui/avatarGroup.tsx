import { Avatar } from "@/app/_components/ui";
import { BoardMember } from "@/types/boards";

interface AvatarGroupProps {
  users: BoardMember[];
}

export const AvatarGroup = ({ users }: AvatarGroupProps) => {
  return (
    <div className="flex flex-row-reverse -space-x-1.5 space-x-reverse">
      {users.map((user, index) => {
        return <Avatar key={`group-user-${index}`} user={user} />;
      })}
    </div>
  );
};
