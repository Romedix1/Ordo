namespace Ordo.Api.Entities;

public enum BoardRole
{
    Owner,
    Viewer,
    Editor,
}

public class BoardMember
{
    public Guid BoardId { get; set; }
    public Guid UserId { get; set; }
    public BoardRole Role { get; set; }
    public DateTime JoinedAt { get; set; }
    public Board Board { get; set; } = null!;
}
