using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using Ordo.Api.Data;
using Ordo.Api.Entities;

namespace Ordo.Api.Endpoints.Boards;

public static class DeleteBoard
{
    public static IEndpointRouteBuilder MapDeleteBoard(this IEndpointRouteBuilder app)
    {
        app.MapDelete("/boards/{boardId:guid}", Delete).WithTags("board").RequireAuthorization();

        return app;
    }

    private static async Task<IResult> Delete(
        Guid boardId,
        ClaimsPrincipal principal,
        AppDbContext db,
        CancellationToken ct
    )
    {
        var rawUserId = principal.FindFirstValue(JwtRegisteredClaimNames.Sub);

        if (!Guid.TryParse(rawUserId, out var userId))
        {
            return Results.Unauthorized();
        }

        var role = await db
            .BoardMembers.Where(bm => bm.BoardId == boardId && bm.UserId == userId)
            .Select(bm => (BoardRole?)bm.Role)
            .FirstOrDefaultAsync(ct);

        if (role is null)
        {
            return Results.NotFound();
        }

        if (role != BoardRole.Owner)
        {
            return Results.Forbid();
        }

        await db.Boards.Where((b) => b.Id == boardId).ExecuteDeleteAsync(ct);

        return Results.NoContent();
    }
}
