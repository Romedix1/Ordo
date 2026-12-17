using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Identity;
using Ordo.Api.Data;
using Ordo.Api.Entities;
using Ordo.Api.Services;

namespace Ordo.Api.Endpoints.Auth;

public static class RegisterUser
{
    public record Request(string Name, string Email, string Password);

    public record Response(Guid Id, string Email);

    public static IEndpointRouteBuilder MapRegisterUser(this IEndpointRouteBuilder app)
    {
        app.MapPost("/auth/register", Register).WithTags("Auth").RequireRateLimiting("Register");

        return app;
    }

    private static async Task<IResult> Register(
        Request request,
        UserManager<User> userManager,
        EmailConfirmationService confirmation,
        CancellationToken ct,
        AppDbContext db
    )
    {
        var errors = new Dictionary<string, string[]>();

        if (string.IsNullOrWhiteSpace(request.Name) || request.Name.Length < 2)
        {
            errors["name"] = ["Name is too short"];
        }

        foreach (var validator in userManager.PasswordValidators)
        {
            var passwordResult = await validator.ValidateAsync(
                userManager,
                null!,
                request.Password
            );

            if (!passwordResult.Succeeded)
            {
                errors["password"] =
                [
                    .. passwordResult.Errors.Select((error) => error.Description),
                ];
            }
        }

        if (
            string.IsNullOrWhiteSpace(request.Email)
            || !new EmailAddressAttribute().IsValid(request.Email)
        )
        {
            errors["email"] = ["Invalid email"];
        }
        else if (await userManager.FindByEmailAsync(request.Email) is not null)
        {
            errors["email"] = ["Email is already taken"];
        }

        if (errors.Count > 0)
        {
            return Results.ValidationProblem(errors);
        }

        var colors = Enum.GetValues<AccentColor>();

        var user = new User
        {
            Name = request.Name,
            Email = request.Email,
            UserName = request.Email,
            AvatarColor = colors[Random.Shared.Next(colors.Length)],
        };

        await using var transaction = await db.Database.BeginTransactionAsync(ct);

        var result = await userManager.CreateAsync(user, request.Password);

        if (!result.Succeeded)
        {
            return Results.BadRequest(result.Errors);
        }

        await confirmation.SendAsync(user, ct);

        await transaction.CommitAsync(ct);

        return Results.Created($"/users/{user.Id}", new Response(user.Id, user.Email));
    }
}
