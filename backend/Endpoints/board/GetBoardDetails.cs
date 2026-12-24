using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using Ordo.Api.Data;
using Ordo.Api.Entities;

namespace Ordo.Api.Endpoints.Boards;

public static class GetBoardDetails
{
    public static IEndpointRouteBuilder MapGetBoardDetails(this IEndpointRouteBuilder app)
    {
        app.MapGet("/boards/{boardId:guid}", GetDetails).WithTags("board").RequireAuthorization();

        return app;
    }

    private static async Task<IResult> GetDetails(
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

        var userRole = await db
            .BoardMembers.Where(bm => bm.BoardId == boardId && bm.UserId == userId)
            .Select(bm => (BoardRole?)bm.Role)
            .FirstOrDefaultAsync(ct);

        if (userRole is null)
        {
            return Results.NotFound();
        }

        var isOwner = userRole == BoardRole.Owner;
        var now = DateTime.UtcNow;

        var board = await db
            .Boards.Where(b => b.Id == boardId)
            .Select(b => new
            {
                b.Id,
                b.Name,
                b.Description,
                Color = b.Color ?? AccentColor.Indigo,
                Members = b
                    .Members.OrderBy(m => m.JoinedAt)
                    .Select(m => new
                    {
                        Id = m.UserId,
                        m.User.Name,
                        m.User.AvatarColor,
                        m.Role,
                        m.User.Email,
                    })
                    .ToList(),
                Columns = b
                    .Columns.OrderBy(c => c.Position)
                    .Select(c => new
                    {
                        c.Id,
                        c.Title,
                        c.Color,
                        c.Position,
                        Cards = c
                            .Cards.OrderBy(ca => ca.Position)
                            .Select(ca => new
                            {
                                ca.Id,
                                ca.Name,
                                ca.Description,
                                ca.Position,
                                ca.Priority,
                                ca.DueDate,
                                ca.CompletedAt,
                                ca.CreatedAt,
                                ca.UpdatedAt,
                                CreatedBy = ca.CreatedBy == null
                                    ? null
                                    : new
                                    {
                                        ca.CreatedBy.Id,
                                        ca.CreatedBy.Name,
                                        ca.CreatedBy.AvatarColor,
                                    },
                                Assignees = ca
                                    .Assignees.Select(u => new
                                    {
                                        u.Id,
                                        u.Name,
                                        u.AvatarColor,
                                    })
                                    .ToList(),
                                Labels = ca
                                    .Labels.Select(l => new
                                    {
                                        l.Id,
                                        l.Name,
                                        l.Color,
                                    })
                                    .ToList(),
                                CommentCount = ca.Comments.Count,
                            })
                            .ToList(),
                    })
                    .ToList(),
                PendingInvites = b
                    .Invites.Where(bi => isOwner)
                    .OrderByDescending(bi => bi.CreatedAt)
                    .Select(bi => new { bi.Id, bi.Email, IsExpired = bi.ExpiresAt <= now })
                    .ToList(),
            })
            .AsSplitQuery()
            .SingleAsync(ct);

        return Results.Ok(new { board, userRole });
    }
}
