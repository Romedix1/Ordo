import { Skeleton } from "@/app/_components/ui";

export const InviteSkeleton = () => {
  const userStyles = "size-8 rounded-full ring-2 ring-card";
  const buttonStyles = "h-9 w-full rounded-lg";

  return (
    <div role="status" className="contents">
      <span className="sr-only">Loading invite...</span>

      <Skeleton className="size-11 rounded-lg" />

      <div className="flex flex-col items-center gap-1">
        <div className="flex h-6 items-center">
          <Skeleton className="h-4 w-36" />
        </div>
        <div className="flex h-8 items-center">
          <Skeleton className="h-6 w-48" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex -space-x-1.5">
          <Skeleton className={userStyles} />
          <Skeleton className={userStyles} />
          <Skeleton className={userStyles} />
        </div>
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-8 w-16" />
      </div>

      <div className="flex w-full flex-col gap-2">
        <Skeleton className={buttonStyles} />
        <Skeleton className={buttonStyles} />
      </div>
    </div>
  );
};
