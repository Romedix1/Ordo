using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.JsonWebTokens;
using Ordo.Api.Data;
using Ordo.Api.Entities;

namespace Ordo.Api.Endpoints.Boards.Member;

public static class DeleteMember
{
    public static IEndpointRouteBuilder MapDeleteMember(this IEndpointRouteBuilder app)
    {
        app.MapDelete("boards/{boardId:guid}/members/{memberId:guid}", Delete)
            .WithTags("board")
            .RequireAuthorization();

        return app;
    }

    private static async Task<IResult> Delete(
        ClaimsPrincipal principal,
        Guid boardId,
        Guid memberId,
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

        if (userId == memberId)
        {
            return Results.ValidationProblem(
                new Dictionary<string, string[]>
                {
                    ["member"] = ["Owner cannot remove themselves."],
                }
            );
        }

        var deleted = await db
            .BoardMembers.Where(bm => bm.BoardId == boardId && bm.UserId == memberId)
            .ExecuteDeleteAsync(ct);

        return deleted == 0 ? Results.NotFound() : Results.NoContent();
    }
}
