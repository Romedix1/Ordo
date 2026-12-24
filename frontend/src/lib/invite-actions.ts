import { API_URL, throwApiError } from "@/lib/auth";
import { BoardRole } from "@/types/boards";

interface InviteUser {
  boardId: string;
  email: string;
  role: BoardRole;
}

export async function inviteUser(accessToken: string, data: InviteUser) {
  const response = await fetch(`${API_URL}/send-invite`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    await throwApiError(response, "Failed to share board");
  }

  return response.json();
}

export async function getInvite(token: string, accessToken?: string) {
  const response = await fetch(
    `${API_URL}/invite/get-invite?token=${encodeURIComponent(token)}`,
    {
      method: "GET",
      ...(accessToken && {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }),
    },
  );

  if (!response.ok) {
    await throwApiError(response, "Failed to get invite");
  }

  return response.json();
}

export async function declineInvite(token: string, accessToken: string) {
  const response = await fetch(
    `${API_URL}/invite/decline?token=${encodeURIComponent(token)}`,
    {
      method: "DELETE",
      headers: { Authorization: `Bearer ${accessToken}` },
    },
  );

  if (!response.ok) {
    await throwApiError(response, "Failed to decline invite");
  }
}

export async function acceptInvite(token: string, accessToken: string) {
  const response = await fetch(`${API_URL}/invite/accept`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ token }),
  });

  if (!response.ok) {
    await throwApiError(response, "Failed to accept invite");
  }
}

export async function cancelInvite(
  accessToken: string,
  boardId: string,
  inviteId: string,
) {
  const response = await fetch(
    `${API_URL}/boards/${boardId}/invites/${inviteId}`,
    { method: "DELETE", headers: { authorization: `bearer ${accessToken}` } },
  );

  if (!response.ok) {
    await throwApiError(response, "Failed to cancel invite");
  }
}

export async function resendInvite(
  accessToken: string,
  boardId: string,
  inviteId: string,
) {
  const response = await fetch(
    `${API_URL}/boards/${boardId}/invites/${inviteId}/resend`,
    {
      method: "POST",
      headers: { authorization: `bearer ${accessToken}` },
    },
  );

  if (!response.ok) {
    await throwApiError(response, "Failed to resend invite");
  }
}
