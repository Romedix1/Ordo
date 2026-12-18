using System.Security.Claims;
using System.Security.Cryptography;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.JsonWebTokens;
using Ordo.Api.Data;
using Ordo.Api.Entities;
using Ordo.Api.Services;

namespace Ordo.Api.Endpoints.Boards.Invite;

public static class ResendInvite
{
    public static IEndpointRouteBuilder MapResendInvite(this IEndpointRouteBuilder app)
    {
        app.MapPost("/boards/{boardId:guid}/invites/{inviteId:guid}/resend", Resend)
            .WithTags("board invite")
            .RequireAuthorization()
            .RequireRateLimiting("SendInvite");

        return app;
    }

    private static async Task<IResult> Resend(
        ClaimsPrincipal principal,
        Guid boardId,
        Guid inviteId,
        BoardInviteEmailService inviteEmailService,
        AppDbContext db,
        CancellationToken ct
    )
    {
        var rawUserId = principal.FindFirstValue(JwtRegisteredClaimNames.Sub);

        if (!Guid.TryParse(rawUserId, out var userId))
        {
            return Results.Unauthorized();
        }

        var inviter = await db
            .BoardMembers.Where(bm =>
                bm.BoardId == boardId && bm.UserId == userId && bm.Role == BoardRole.Owner
            )
            .Select(bm => new { InviterName = bm.User.Name, BoardName = bm.Board.Name })
            .FirstOrDefaultAsync(ct);

        if (inviter is null)
        {
            return Results.Forbid();
        }

        var invite = await db.BoardInvites.FirstOrDefaultAsync(
            bi => bi.BoardId == boardId && bi.Id == inviteId,
            ct
        );

        if (invite is null)
        {
            return Results.NotFound();
        }

        var inviteToken = WebEncoders.Base64UrlEncode(RandomNumberGenerator.GetBytes(32));

        invite.TokenHash = TokenService.HashToken(inviteToken);
        invite.CreatedAt = DateTime.UtcNow;
        invite.ExpiresAt = DateTime.UtcNow.AddDays(7);

        await inviteEmailService.SendAsync(
            invite.Email,
            inviter.InviterName,
            inviter.BoardName,
            inviteToken,
            ct
        );

        return Results.NoContent();
    }
}
