import { API_URL, throwApiError } from "@/lib/auth";
import { CreateBoardValues } from "@/schemas/create-board";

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
