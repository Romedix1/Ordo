using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.JsonWebTokens;
using Ordo.Api.Data;
using Ordo.Api.Entities;

namespace Ordo.Api.Endpoints.Boards;

public record CreateBoardRequest(string Title, string? Description, string? Color);

// TODO: ADD RATELIMIT
public static class CreateBoard
{
    private const int MaxBoardsPerUser = 10;

    public static IEndpointRouteBuilder MapCreateBoard(this IEndpointRouteBuilder app)
    {
        app.MapPost("/create-board", Create)
            .WithTags("board")
            .RequireAuthorization()
            .RequireRateLimiting("CreateBoard");

        return app;
    }

    private static async Task<IResult> Create(
        ClaimsPrincipal principal,
        CreateBoardRequest request,
        AppDbContext db,
        CancellationToken ct
    )
    {
        var rawUserId = principal.FindFirstValue(JwtRegisteredClaimNames.Sub);

        if (!Guid.TryParse(rawUserId, out var userId))
        {
            return Results.Unauthorized();
        }

        if (string.IsNullOrWhiteSpace(request.Title))
        {
            return Results.ValidationProblem(
                new Dictionary<string, string[]> { ["title"] = ["Title is required"] }
            );
        }

        var trimmedTitle = request.Title.Trim();

        if (trimmedTitle.Length > 100)
        {
            return Results.ValidationProblem(
                new Dictionary<string, string[]> { ["title"] = ["Title is too long"] }
            );
        }

        var trimmedDescription = string.IsNullOrWhiteSpace(request.Description)
            ? null
            : request.Description.Trim();

        if (trimmedDescription?.Length > 100)
        {
            return Results.ValidationProblem(
                new Dictionary<string, string[]> { ["description"] = ["Description is too long"] }
            );
        }

        if (
            !Enum.TryParse<AccentColor>(request.Color, ignoreCase: true, out var color)
            || !Enum.IsDefined(color)
        )
        {
            return Results.ValidationProblem(
                new Dictionary<string, string[]> { ["color"] = ["Invalid color"] }
            );
        }

        var boardCount = await db.BoardMembers.CountAsync(
            m => m.UserId == userId && m.Role == BoardRole.Owner,
            ct
        );

        if (boardCount >= MaxBoardsPerUser)
        {
            return Results.Problem(
                title: $"You can create up to {MaxBoardsPerUser} boards",
                statusCode: StatusCodes.Status403Forbidden
            );
        }

        await using var transaction = await db.Database.BeginTransactionAsync(ct);

        var board = new Board
        {
            Id = Guid.NewGuid(),
            Name = trimmedTitle,
            Description = trimmedDescription,
            Color = color,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow,
        };

        db.Boards.Add(board);

        await db.BoardMembers.AddAsync(
            new BoardMember
            {
                BoardId = board.Id,
                UserId = userId,
                Role = BoardRole.Owner,
                JoinedAt = DateTime.UtcNow,
            },
            ct
        );

        await db.SaveChangesAsync(ct);
        await transaction.CommitAsync(ct);

        return Results.Created($"/boards/{board.Id}", new { board.Id });
    }
}
