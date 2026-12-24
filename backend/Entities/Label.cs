namespace Ordo.Api.Entities;

public class Label
{
    public Guid Id { get; set; }
    public Guid BoardId { get; set; }
    public Board Board { get; set; } = null!;
    public string Name { get; set; } = string.Empty;
    public AccentColor Color { get; set; }
}
