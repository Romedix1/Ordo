import { API_URL, throwApiError } from "@/lib/auth";
import { CreateBoardValues } from "@/schemas/create-board";
import { AccentColor, BoardDetails, BoardRole } from "@/types/boards";

export async function createBoard(
  data: CreateBoardValues,
  accessToken: string,
) {
  const response = await fetch(`${API_URL}/create-board`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    await throwApiError(response, "Failed to create board.");
  }

  return response.json();
}

export async function getBoards(accessToken: string) {
  const response = await fetch(`${API_URL}/get-boards`, {
    method: "GET",
    headers: {
      "Content-type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    await throwApiError(response, "Failed to get boards.");
  }

  return response.json();
}

export async function deleteBoard(accessToken: string, boardId: string) {
  const response = await fetch(`${API_URL}/boards/${boardId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    await throwApiError(response, "Failed to delete board.");
  }
}

export async function getBoardDetails(
  accessToken: string,
  boardId: string,
): Promise<{ board: BoardDetails; userRole: BoardRole }> {
  const response = await fetch(`${API_URL}/boards/${boardId}`, {
    method: "GET",
    headers: {
      authorization: `Bearer ${accessToken}`,
      "Content-type": "application/json",
    },
  });

  if (!response.ok) {
    await throwApiError(response, "Failed to get board details");
  }

  return response.json();
}

export async function deleteMember(
  accessToken: string,
  boardId: string,
  memberId: string,
) {
  const response = await fetch(
    `${API_URL}/boards/${boardId}/members/${memberId}`,
    {
      method: "DELETE",
      headers: { Authorization: `Bearer ${accessToken}` },
    },
  );

  if (!response.ok) {
    await throwApiError(response, "Failed to delete board member");
  }
}

export async function updateMemberRole(
  accessToken: string,
  boardId: string,
  memberId: string,
  role: BoardRole,
) {
  const response = await fetch(
    `${API_URL}/boards/${boardId}/members/${memberId}?role=${role}`,
    { method: "PATCH", headers: { Authorization: `Bearer ${accessToken}` } },
  );

  if (!response.ok) {
    await throwApiError(response, "Failed to update member role");
  }
}

export interface UpdateBoardRequest {
  name?: string;
  description?: string;
  color?: AccentColor;
}

export async function updateBoard(
  accessToken: string,
  boardId: string,
  data: UpdateBoardRequest,
) {
  const response = await fetch(`${API_URL}/boards/${boardId}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    await throwApiError(response, "Failed to update board");
  }
}
