using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.EntityFrameworkCore;
using Ordo.Api.Data;
using Ordo.Api.Entities;
using Ordo.Api.Services;

namespace Ordo.Api.Endpoints.Boards.Invite;

public record SendInviteRequest(Guid BoardId, string Email, BoardRole Role);

public static class SendInvite
{
    public static IEndpointRouteBuilder MapSendInvite(this IEndpointRouteBuilder app)
    {
        app.MapPost("/send-invite", Share)
            .WithTags("board")
            .RequireAuthorization()
            .RequireRateLimiting("SendInvite");

        return app;
    }

    private static async Task<IResult> Share(
        ClaimsPrincipal principal,
        SendInviteRequest request,
        AppDbContext db,
        BoardInviteEmailService inviteEmailService,
        CancellationToken ct
    )
    {
        var role = request.Role;
        var boardId = request.BoardId;
        var email = request.Email?.Trim().ToLowerInvariant() ?? "";

        if (!Enum.IsDefined(role) || role == BoardRole.Owner)
        {
            return Results.ValidationProblem(
                new Dictionary<string, string[]> { ["role"] = ["Invalid role."] }
            );
        }

        if (email.Length == 0 || email.Length > 254 || !email.Contains('@'))
        {
            return Results.ValidationProblem(
                new Dictionary<string, string[]> { ["email"] = ["Invalid email."] }
            );
        }

        var rawUserId = principal.FindFirstValue(JwtRegisteredClaimNames.Sub);

        if (!Guid.TryParse(rawUserId, out var userId))
        {
            return Results.Unauthorized();
        }

        var inviterUser = await db
            .BoardMembers.Where(bm => bm.UserId == userId && bm.BoardId == boardId)
            .Select(bm => new
            {
                bm.Role,
                InviterName = bm.User.Name,
                BoardName = bm.Board.Name,
            })
            .FirstOrDefaultAsync(ct);

        if (inviterUser is null || inviterUser.Role != BoardRole.Owner)
        {
            return Results.Forbid();
        }

        var invitePending = await db.BoardInvites.AnyAsync(
            bi => bi.BoardId == boardId && bi.Email == email && bi.ExpiresAt > DateTime.UtcNow,
            ct
        );

        var normalizedEmail = email.ToUpperInvariant();

        var isMember = await db.BoardMembers.AnyAsync(
            bm => bm.BoardId == boardId && bm.User.NormalizedEmail == normalizedEmail,
            ct
        );

        if (isMember)
        {
            return Results.ValidationProblem(
                new Dictionary<string, string[]> { ["email"] = ["User is a board member."] }
            );
        }

        if (invitePending)
        {
            return Results.ValidationProblem(
                new Dictionary<string, string[]> { ["email"] = ["Invite is pending."] }
            );
        }

        var inviteToken = WebEncoders.Base64UrlEncode(RandomNumberGenerator.GetBytes(32));
        var tokenHash = TokenService.HashToken(inviteToken);

        var boardInvite = new BoardInvite
        {
            Id = Guid.NewGuid(),
            BoardId = boardId,
            Email = email,
            Role = role,
            TokenHash = tokenHash,
            CreatedAt = DateTime.UtcNow,
            ExpiresAt = DateTime.UtcNow.AddDays(7),
        };

        db.BoardInvites.Add(boardInvite);

        await inviteEmailService.SendAsync(
            email,
            inviterUser.InviterName,
            inviterUser.BoardName,
            inviteToken,
            ct
        );

        return Results.Ok(new { boardInvite.Id, boardInvite.Email });
    }
}
