using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using Ordo.Api.Data;
using Ordo.Api.Entities;
using Ordo.Api.Services;

namespace Ordo.Api.Endpoints.Boards.Invite;

public static class GetInvite
{
    public record MemberResponse(Guid Id, string Name, AccentColor AvatarColor);

    public record Response(
        BoardRole Role,
        Guid BoardId,
        string BoardName,
        List<MemberResponse> Members,
        string OwnerName,
        AccentColor? BoardColor
    );

    public static IEndpointRouteBuilder MapGetInvite(this IEndpointRouteBuilder app)
    {
        app.MapGet("invite/get-invite", Get).WithTags("board invite");

        return app;
    }

    private static async Task<IResult> Get(
        AppDbContext db,
        string token,
        ClaimsPrincipal? principal,
        CancellationToken ct
    )
    {
        if (string.IsNullOrWhiteSpace(token))
        {
            return Results.NotFound();
        }

        var tokenHash = TokenService.HashToken(token);

        var invite = await db
            .BoardInvites.Where(bi => bi.TokenHash == tokenHash)
            .Select(bi => new
            {
                bi.Email,
                bi.Role,
                bi.ExpiresAt,
                BoardId = bi.Board.Id,
                BoardName = bi.Board.Name,
                BoardColor = bi.Board.Color,
                Members = bi
                    .Board.Members.OrderBy(m => m.JoinedAt)
                    .Select(m => new MemberResponse(m.UserId, m.User.Name, m.User.AvatarColor))
                    .ToList(),
                OwnerName = bi
                    .Board.Members.Where(m => m.Role == BoardRole.Owner)
                    .Select(m => m.User.Name)
                    .FirstOrDefault()!,
            })
            .FirstOrDefaultAsync(ct);

        if (invite is null)
        {
            return Results.NotFound();
        }

        var at = invite.Email.IndexOf('@');
        var redactedEmail =
            at > 1 ? invite.Email[0] + new string('•', at - 1) + invite.Email[at..] : invite.Email;

        if (principal?.Identity?.IsAuthenticated != true)
        {
            return Results.Json(
                new { redactedEmail },
                statusCode: StatusCodes.Status401Unauthorized
            );
        }

        var rawUserId = principal.FindFirstValue(JwtRegisteredClaimNames.Sub);

        if (!Guid.TryParse(rawUserId, out var userId))
        {
            return Results.Unauthorized();
        }

        var userEmail = await db
            .Users.Where(u => u.Id == userId)
            .Select(u => u.Email)
            .FirstOrDefaultAsync(ct);

        if (invite.ExpiresAt <= DateTime.UtcNow)
        {
            return Results.ValidationProblem(
                new Dictionary<string, string[]> { ["token"] = ["Invite expired."] }
            );
        }

        if (!string.Equals(invite.Email, userEmail, StringComparison.OrdinalIgnoreCase))
        {
            return Results.Json(new { redactedEmail }, statusCode: StatusCodes.Status403Forbidden);
        }

        return Results.Ok(
            new Response(
                invite.Role,
                invite.BoardId,
                invite.BoardName,
                invite.Members,
                invite.OwnerName,
                invite.BoardColor
            )
        );
    }
}
