import { Avatar } from "@/app/_components/ui";
import { AppTooltip } from "@/app/_components/ui/app-tooltip";
import { BoardRole, UserSummary } from "@/types/boards";

interface AvatarGroupProps {
  users: (UserSummary & { role?: BoardRole })[];
  tooltip?: boolean;
}

const MAX_VISIBLE = 3;
const MAX_NAMES_IN_TOOLTIP = 5;

export const AvatarGroup = ({ users, tooltip = false }: AvatarGroupProps) => {
  const userCount = users.length;
  const visibleUsers = users.slice(0, MAX_VISIBLE);
  const hiddenUsers = users.slice(MAX_VISIBLE);

  const additionalUsersCount = userCount - MAX_VISIBLE;

  const names = hiddenUsers
    .slice(0, MAX_NAMES_IN_TOOLTIP)
    .map((user) => user.name)
    .join("\n");

  const restCount = hiddenUsers.length - MAX_NAMES_IN_TOOLTIP;
  const hiddenUsersText =
    restCount > 0 ? `${names} and ${restCount} more` : names;

  return (
    <div className="flex flex-row-reverse -space-x-1.5 space-x-reverse">
      {userCount > MAX_VISIBLE && (
        <AppTooltip
          label={`${hiddenUsers.length} more members`}
          content={
            <span className="whitespace-pre-line">{hiddenUsersText}</span>
          }
        >
          <div className="flex items-center justify-center bg-secondary size-8 rounded-full text-sm  font-semibold text-muted-foreground">
            {additionalUsersCount >= 100 ? "99+" : `+${additionalUsersCount}`}
          </div>
        </AppTooltip>
      )}

      {visibleUsers.map((user) => (
        <Avatar key={user.id} user={user} tooltip={tooltip} />
      ))}
    </div>
  );
};
