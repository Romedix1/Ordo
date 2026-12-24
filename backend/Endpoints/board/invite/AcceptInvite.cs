using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using Ordo.Api.Data;
using Ordo.Api.Entities;
using Ordo.Api.Services;

namespace Ordo.Api.Endpoints.Boards.Invite;

public static class AcceptInvite
{
    public record Request(string Token);

    public static IEndpointRouteBuilder MapAcceptInvite(this IEndpointRouteBuilder app)
    {
        app.MapPost("invite/accept", Accept).WithTags("board invite").RequireAuthorization();

        return app;
    }

    private static async Task<IResult> Accept(
        ClaimsPrincipal principal,
        Request request,
        AppDbContext db,
        CancellationToken ct
    )
    {
        if (string.IsNullOrWhiteSpace(request.Token))
        {
            return Results.NotFound();
        }

        var rawUserId = principal.FindFirstValue(JwtRegisteredClaimNames.Sub);

        if (!Guid.TryParse(rawUserId, out var userId))
        {
            return Results.Unauthorized();
        }

        var tokenHash = TokenService.HashToken(request.Token);

        var user = await db
            .Users.Where(u => u.Id == userId)
            .Select(u => new { u.Email, u.Id })
            .FirstOrDefaultAsync(ct);

        if (user?.Email is null)
        {
            return Results.NotFound();
        }

        var userEmail = user.Email.ToLowerInvariant();

        var invite = await db
            .BoardInvites.Where(bi =>
                bi.TokenHash == tokenHash && bi.Email == userEmail && bi.ExpiresAt > DateTime.UtcNow
            )
            .Select(bi => new
            {
                bi.Id,
                bi.BoardId,
                bi.Role,
            })
            .FirstOrDefaultAsync(ct);

        if (invite is null)
        {
            return Results.NotFound();
        }

        var isMember = await db.BoardMembers.AnyAsync(
            bm => bm.BoardId == invite.BoardId && bm.UserId == user.Id,
            ct
        );

        if (isMember)
        {
            return Results.ValidationProblem(
                new Dictionary<string, string[]> { ["token"] = ["User is a board member."] }
            );
        }

        await using var transaction = await db.Database.BeginTransactionAsync(ct);

        var deleted = await db.BoardInvites.Where(bi => bi.Id == invite.Id).ExecuteDeleteAsync(ct);

        if (deleted == 0)
        {
            return Results.NotFound();
        }

        var boardMember = new BoardMember
        {
            BoardId = invite.BoardId,
            UserId = user.Id,
            Role = invite.Role,
            JoinedAt = DateTime.UtcNow,
        };

        db.BoardMembers.Add(boardMember);
        await db.SaveChangesAsync(ct);

        await transaction.CommitAsync(ct);

        return Results.Ok();
    }
}
