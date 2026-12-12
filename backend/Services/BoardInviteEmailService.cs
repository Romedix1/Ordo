namespace Ordo.Api.Services;

public class BoardInviteEmailService(EmailOutbox outbox, FrontendLinks links)
{
    public async Task SendAsync(
        string email,
        string inviterName,
        string boardName,
        string token,
        CancellationToken ct = default
    )
    {
        var html = EmailTemplates.BoardInvite(inviterName, boardName, links.BoardInvite(token));
        await outbox.EnqueueAsync(email, $"{inviterName} invited you to {boardName} on Ordo", html, ct);
    }
}
