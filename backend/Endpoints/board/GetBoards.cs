using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using Ordo.Api.Data;
using Ordo.Api.Entities;

namespace Ordo.Api.Endpoints.Boards;

public static class GetBoards
{
    public static IEndpointRouteBuilder MapGetBoards(this IEndpointRouteBuilder app)
    {
        app.MapGet("/get-boards", Get).WithTags("board").RequireAuthorization();

        return app;
    }

    private static async Task<IResult> Get(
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

        var totalBoardCount = await db.BoardMembers.Where(m => m.UserId == userId).CountAsync(ct);
        var sharedBoardCount = await db
            .BoardMembers.Where(m => m.UserId == userId && m.Role != BoardRole.Owner)
            .CountAsync(ct);

        var boards = await db
            .BoardMembers.Where(m => m.UserId == userId)
            .Select(m => new
            {
                m.Board.Id,
                m.Board.Name,
                m.Board.Description,
                Color = m.Board.Color ?? AccentColor.Indigo,
                m.Board.UpdatedAt,
                Members = m
                    .Board.Members.OrderBy(bm => bm.JoinedAt)
                    .Select(bm => new
                    {
                        Id = bm.UserId,
                        bm.User.Name,
                        bm.User.AvatarColor,
                        bm.Role,
                    })
                    .ToList(),
            })
            .OrderByDescending((b) => b.UpdatedAt)
            .ToListAsync(ct);

        return Results.Ok(
            new
            {
                totalBoardCount,
                sharedBoardCount,
                boards,
            }
        );
    }
}
