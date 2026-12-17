using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.JsonWebTokens;
using Ordo.Api.Data;
using Ordo.Api.Entities;

namespace Ordo.Api.Endpoints.Boards.Member;

public static class UpdateMemberRole
{
    public static IEndpointRouteBuilder MapUpdateMemberRole(this IEndpointRouteBuilder app)
    {
        app.MapPatch("/boards/{boardId:guid}/members/{memberId:guid}", Update)
            .WithTags("board member")
            .RequireAuthorization()
            .RequireRateLimiting("UpdateMemberRole");

        return app;
    }

    private static async Task<IResult> Update(
        ClaimsPrincipal principal,
        Guid boardId,
        Guid memberId,
        BoardRole role,
        AppDbContext db,
        CancellationToken ct
    )
    {
        if (!Enum.IsDefined(role) || role == BoardRole.Owner)
        {
            return Results.ValidationProblem(
                new Dictionary<string, string[]> { ["role"] = ["Invalid role."] }
            );
        }

        var rawUserId = principal.FindFirstValue(JwtRegisteredClaimNames.Sub);

        if (!Guid.TryParse(rawUserId, out var userId))
        {
            return Results.Unauthorized();
        }

        if (userId == memberId)
        {
            return Results.ValidationProblem(
                new Dictionary<string, string[]>
                {
                    ["member"] = ["Owner cannot change their own role."],
                }
            );
        }

        var isOwner = await db.BoardMembers.AnyAsync(
            bm => bm.BoardId == boardId && bm.Role == BoardRole.Owner && bm.UserId == userId,
            ct
        );

        if (!isOwner)
        {
            return Results.Forbid();
        }

        var updated = await db
            .BoardMembers.Where(bm => bm.UserId == memberId && bm.BoardId == boardId)
            .ExecuteUpdateAsync(s => s.SetProperty(mb => mb.Role, role), ct);

        return updated == 0 ? Results.NotFound() : Results.NoContent();
    }
}
