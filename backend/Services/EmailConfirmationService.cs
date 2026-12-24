using System.Text;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.WebUtilities;
using Ordo.Api.Entities;

namespace Ordo.Api.Services;

public class EmailConfirmationService(UserManager<User> users, EmailOutbox outbox, FrontendLinks links)
{
    public async Task SendAsync(User user, CancellationToken ct = default)
    {
        var token = await users.GenerateEmailConfirmationTokenAsync(user);
        var encodedToken = WebEncoders.Base64UrlEncode(Encoding.UTF8.GetBytes(token));

        var link = links.VerifyEmail(user.Id, encodedToken);

        var html = EmailTemplates.ConfirmEmail(user.Name, link);
        await outbox.EnqueueAsync(user.Email!, "Confirm your Ordo account", html, ct);
    }
}