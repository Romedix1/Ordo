using Microsoft.EntityFrameworkCore;
using Ordo.Api.Entities;

namespace Ordo.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();
    public DbSet<EmailOutboxMessage> EmailOutbox => Set<EmailOutboxMessage>();
    public DbSet<Board> Boards => Set<Board>();
    public DbSet<BoardMember> BoardMembers => Set<BoardMember>();
    public DbSet<Card> Cards => Set<Card>();
    public DbSet<Comment> Comments => Set<Comment>();
    public DbSet<Label> Labels => Set<Label>();
    public DbSet<Column> Columns => Set<Column>();
    public DbSet<BoardInvite> BoardInvites => Set<BoardInvite>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>(entity =>
        {
            entity.HasKey(e => e.Id);
        });

        modelBuilder.Entity<RefreshToken>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.HasIndex(e => e.TokenHash).IsUnique();
            entity.Property(e => e.TokenHash).HasMaxLength(64);
            entity
                .HasOne<User>()
                .WithMany()
                .HasForeignKey(e => e.UserId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<EmailOutboxMessage>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.To).HasMaxLength(256);
            entity.Property(e => e.Subject).HasMaxLength(256);
            entity.Property(e => e.LastError).HasMaxLength(2000);
            entity.HasIndex(e => new
            {
                e.SentAt,
                e.FailedAt,
                e.NextAttemptAt,
            });
        });

        modelBuilder.Entity<Board>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Name).HasMaxLength(128);
            entity.Property(e => e.Description).HasMaxLength(2048);
        });

        modelBuilder.Entity<BoardMember>(entity =>
        {
            entity.HasKey(e => new { e.BoardId, e.UserId });
            entity.Property(e => e.Role).HasConversion<string>().HasMaxLength(20);

            entity
                .HasOne(e => e.Board)
                .WithMany(b => b.Members)
                .HasForeignKey(e => e.BoardId)
                .OnDelete(DeleteBehavior.Cascade);

            entity
                .HasOne(e => e.User)
                .WithMany()
                .HasForeignKey(e => e.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            entity.HasIndex(e => e.UserId);
        });

        modelBuilder.Entity<Comment>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Text).HasMaxLength(1024);
            entity
                .HasOne(e => e.Card)
                .WithMany(c => c.Comments)
                .HasForeignKey(e => e.CardId)
                .OnDelete(DeleteBehavior.Cascade);
            entity
                .HasOne(e => e.Author)
                .WithMany()
                .HasForeignKey(e => e.AuthorId)
                .OnDelete(DeleteBehavior.SetNull);
        });

        modelBuilder.Entity<Label>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Name).HasMaxLength(50);
            entity
                .HasOne(e => e.Board)
                .WithMany(b => b.Labels)
                .HasForeignKey(e => e.BoardId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<Card>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity
                .HasOne(e => e.Column)
                .WithMany(c => c.Cards)
                .HasForeignKey(e => e.ColumnId)
                .OnDelete(DeleteBehavior.Cascade);
            entity.Property(e => e.Name).HasMaxLength(256);
            entity.Property(e => e.Description).HasMaxLength(2048);
            entity
                .HasOne(e => e.CreatedBy)
                .WithMany()
                .HasForeignKey(e => e.CreatedById)
                .OnDelete(DeleteBehavior.SetNull);
            entity.HasMany(e => e.Labels).WithMany().UsingEntity(j => j.ToTable("CardLabels"));
            entity
                .HasMany(e => e.Assignees)
                .WithMany()
                .UsingEntity(j => j.ToTable("CardAssignees"));
            entity.HasIndex(e => new { e.ColumnId, e.Position });
        });

        modelBuilder.Entity<Column>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Title).HasMaxLength(128);
            entity
                .HasOne(e => e.Board)
                .WithMany(b => b.Columns)
                .HasForeignKey(e => e.BoardId)
                .OnDelete(DeleteBehavior.Cascade);
            entity.HasIndex(e => new { e.BoardId, e.Position });
        });

        modelBuilder.Entity<BoardInvite>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Email).HasMaxLength(256);
            entity.Property(e => e.TokenHash).HasMaxLength(64);
            entity.Property(e => e.Role).HasConversion<string>().HasMaxLength(20);
            entity.HasOne(e => e.Board).WithMany(b => b.Invites).HasForeignKey(e => e.BoardId);
        });
    }
}
