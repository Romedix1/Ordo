namespace Ordo.Api.Services;

public class FrontendLinks(IConfiguration config)
{
    private readonly string baseUrl = config["Frontend:Url"] ?? "http://localhost:3000";

    public string VerifyEmail(Guid userId, string token) =>
        $"{baseUrl}/verify-email?userId={userId}&token={token}";

    public string ResetPassword(Guid userId, string token) =>
        $"{baseUrl}/change-password?userId={userId}&token={token}";

    public string BoardInvite(string token) => $"{baseUrl}/board/invite?token={token}";
}
