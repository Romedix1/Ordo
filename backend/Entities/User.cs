using Microsoft.AspNetCore.Identity;

namespace Ordo.Api.Entities;

public class User : IdentityUser<Guid>
{
    public string Name { get; set; } = string.Empty;
    public AccentColor AvatarColor { get; set; }
}
