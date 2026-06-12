using Microsoft.EntityFrameworkCore;
using RequestManagement.API.Models;

namespace RequestManagement.API.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Request> Requests => Set<Request>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Request>(entity =>
        {
            entity.ToTable("requests");
            entity.HasKey(r => r.Id);

            entity.Property(r => r.Id).HasColumnName("id").UseIdentityAlwaysColumn();
            entity.Property(r => r.Title).HasColumnName("title").HasMaxLength(255).IsRequired();
            entity.Property(r => r.Type).HasColumnName("type").HasMaxLength(100).IsRequired();
            entity.Property(r => r.RequesterName).HasColumnName("requester_name").HasMaxLength(255).IsRequired();
            entity.Property(r => r.RequesterEmail).HasColumnName("requester_email").HasMaxLength(255).IsRequired();
            entity.Property(r => r.Description).HasColumnName("description").IsRequired();
            entity.Property(r => r.CreatedAt).HasColumnName("created_at").HasDefaultValueSql("NOW()");
            entity.Property(r => r.DeletedAt).HasColumnName("deleted_at").IsRequired(false);
        });
    }
}
