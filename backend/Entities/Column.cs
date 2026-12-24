namespace Ordo.Api.Entities;

public class Column
{
    public Guid Id { get; set; }
    public int Position { get; set; }
    public required string Title { get; set; }
    public AccentColor Color { get; set; }
    public Guid BoardId { get; set; }
    public Board Board { get; set; } = null!;
    public List<Card> Cards { get; set; } = [];
}
