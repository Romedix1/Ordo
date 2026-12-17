using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using Ordo.Api.Data;
using Ordo.Api.Services;

namespace Ordo.Api.Endpoints.Boards.Invite;

public static class DeclineInvite
{
    public static IEndpointRouteBuilder MapDeclineInvite(this IEndpointRouteBuilder app)
    {
        app.MapDelete("invite/decline", Delete).WithTags("board invite");

        return app;
    }

    private static async Task<IResult> Delete(
        ClaimsPrincipal principal,
        string token,
        AppDbContext db,
        CancellationToken ct
    )
    {
        if (string.IsNullOrWhiteSpace(token))
        {
            return Results.NotFound();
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

        if (userEmail is null)
        {
            return Results.Unauthorized();
        }

        var email = userEmail.ToLowerInvariant();
        var tokenHash = TokenService.HashToken(token);

        var deleted = await db
            .BoardInvites.Where(bi => bi.Email == email && bi.TokenHash == tokenHash)
            .ExecuteDeleteAsync(ct);

        return deleted == 0 ? Results.NotFound() : Results.NoContent();
    }
}
