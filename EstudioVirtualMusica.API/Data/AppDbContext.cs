using Microsoft.EntityFrameworkCore;
using EstudioVirtualMusica.API.Models;

namespace EstudioVirtualMusica.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
        public DbSet<Lesson> Lessons { get; set; }
        public DbSet<Recording> Recordings { get; set; }
        public DbSet<User> Users { get; set; }
    }
}
