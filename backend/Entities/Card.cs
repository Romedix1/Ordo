namespace Ordo.Api.Entities;

public enum Priority
{
    None = 0,
    Low = 1,
    Medium = 2,
    High = 3,
    Urgent = 4,
}

public class Card
{
    public Guid Id { get; set; }
    public Guid ColumnId { get; set; }

    // public Column Column { get; set; } = null!;
    public string Name { get; set; } = string.Empty;
    public int Position { get; set; }
    public string? Description { get; set; }
    public Priority Priority { get; set; } = Priority.None;
    public DateOnly? DueDate { get; set; }
    public DateTime? CompletedAt { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
    public Guid? CreatedById { get; set; }
    public User? CreatedBy { get; set; }
    public List<Label> Labels { get; set; } = [];
    public List<User> Assignees { get; set; } = [];
    public List<Comment> Comments { get; set; } = [];
}
