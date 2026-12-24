using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.JsonWebTokens;
using Ordo.Api.Data;
using Ordo.Api.Entities;

namespace Ordo.Api.Endpoints.Boards.Invite;

public record PendingInviteResponse(Guid Id, string Email, bool IsExpired);

public static class GetPendingInvites
{
    public static IEndpointRouteBuilder MapGetPendingInvites(this IEndpointRouteBuilder app)
    {
        app.MapGet("/boards/{boardId:guid}/invites", Get)
            .WithTags("board invite")
            .RequireAuthorization();

        return app;
    }

    private static async Task<IResult> Get(
        ClaimsPrincipal principal,
        Guid boardId,
        AppDbContext db,
        CancellationToken ct
    )
    {
        var rawUserId = principal.FindFirstValue(JwtRegisteredClaimNames.Sub);

        if (!Guid.TryParse(rawUserId, out var userId))
        {
            return Results.Unauthorized();
        }

        var isOwner = await db.BoardMembers.AnyAsync(
            bm => bm.BoardId == boardId && bm.UserId == userId && bm.Role == BoardRole.Owner,
            ct
        );

        if (!isOwner)
        {
            return Results.Forbid();
        }

        var now = DateTime.UtcNow;

        var invites = await db
            .BoardInvites.Where(bi => bi.BoardId == boardId)
            .OrderByDescending(bi => bi.CreatedAt)
            .Select(bi => new PendingInviteResponse(
                bi.Id,
                bi.Email,
                IsExpired: bi.ExpiresAt <= now
            ))
            .ToListAsync(ct);

        return Results.Ok(invites);
    }
}
