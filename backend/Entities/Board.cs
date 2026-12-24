namespace Ordo.Api.Entities;

public class Board
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; } = string.Empty;
    public List<Column> Columns { get; set; } = [];
    public List<Label> Labels { get; set; } = [];
    public AccentColor? Color { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
    public List<BoardInvite> Invites { get; set; } = [];
    public List<BoardMember> Members { get; set; } = [];
}
