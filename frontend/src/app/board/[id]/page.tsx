import { AuthGuard } from "@/app/_components/auth";
import { BoardContent } from "@/app/board/[id]/_components/board-content";
import { Suspense } from "react";

interface BoardDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default function BoardDetailsPage({ params }: BoardDetailsPageProps) {
  return (
    <AuthGuard when="unauthenticated" to="/">
      <Suspense fallback={null}>
        <BoardContentWithId params={params} />
      </Suspense>
    </AuthGuard>
  );
}

async function BoardContentWithId({ params }: BoardDetailsPageProps) {
  const { id } = await params;

  return <BoardContent id={id} />;
}
