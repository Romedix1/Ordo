using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using Ordo.Api.Data;
using Ordo.Api.Entities;

public static class UpdateBoard
{
    public record UpdateBoardRequest(string? Name, string? Description, string? Color);

    public static IEndpointRouteBuilder MapUpdateBoard(this IEndpointRouteBuilder app)
    {
        app.MapPatch("/boards/{boardId:guid}", Update)
            .WithTags("board")
            .RequireAuthorization()
            .RequireRateLimiting("UpdateBoard");

        return app;
    }

    private static async Task<IResult> Update(
        ClaimsPrincipal principal,
        Guid boardId,
        UpdateBoardRequest request,
        AppDbContext db,
        CancellationToken ct
    )
    {
        var rawUserId = principal.FindFirstValue(JwtRegisteredClaimNames.Sub);

        if (!Guid.TryParse(rawUserId, out var userId))
        {
            return Results.Unauthorized();
        }

        var board = await db.Boards.FirstOrDefaultAsync(b => b.Id == boardId, ct);

        if (board is null)
        {
            return Results.NotFound();
        }

        var userRole = await db
            .BoardMembers.Where(bm => bm.UserId == userId && bm.BoardId == boardId)
            .Select(bm => (BoardRole?)bm.Role)
            .FirstOrDefaultAsync(ct);

        if (userRole is null)
        {
            return Results.NotFound();
        }

        if (userRole is not BoardRole.Owner)
        {
            return Results.Forbid();
        }

        if (request.Name is not null)
        {
            var name = request.Name.Trim();

            if (name.Length is 0 or > 128)
            {
                return Results.ValidationProblem(
                    new Dictionary<string, string[]> { ["name"] = ["Invalid name."] }
                );
            }

            board.Name = name;
        }

        if (request.Description is not null)
        {
            var description = request.Description.Trim();

            if (description.Length > 2048)
            {
                return Results.ValidationProblem(
                    new Dictionary<string, string[]> { ["description"] = ["Invalid description"] }
                );
            }

            board.Description = description.Length == 0 ? null : description;
        }

        if (request.Color is not null)
        {
            if (
                !Enum.TryParse<AccentColor>(request.Color, ignoreCase: true, out var color)
                || !Enum.IsDefined(color)
            )
            {
                return Results.ValidationProblem(
                    new Dictionary<string, string[]> { ["color"] = ["Invalid color."] }
                );
            }

            board.Color = color;
        }

        board.UpdatedAt = DateTime.UtcNow;
        await db.SaveChangesAsync(ct);

        return Results.NoContent();
    }
}
