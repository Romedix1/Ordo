import { API_URL, throwApiError } from "@/lib/auth";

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
