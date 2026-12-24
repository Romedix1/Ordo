using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.JsonWebTokens;
using Ordo.Api.Data;
using Ordo.Api.Entities;

namespace Ordo.Api.Endpoints.Boards.Invite;

public static class CancelInvite
{
    public static IEndpointRouteBuilder MapCancelInvite(this IEndpointRouteBuilder app)
    {
        app.MapDelete("/boards/{boardId:guid}/invites/{inviteId:guid}", Delete)
            .WithTags("board invite")
            .RequireAuthorization();

        return app;
    }

    private static async Task<IResult> Delete(
        ClaimsPrincipal principal,
        Guid boardId,
        Guid inviteId,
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

        var deleted = await db
            .BoardInvites.Where(bi => bi.BoardId == boardId && bi.Id == inviteId)
            .ExecuteDeleteAsync(ct);

        return deleted == 0 ? Results.NotFound() : Results.NoContent();
    }
}
