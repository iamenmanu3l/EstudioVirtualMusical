using EstudioVirtualMusica.API.Data;
using EstudioVirtualMusica.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EstudioVirtualMusica.API.Services
{
    public class UserService
    {
        private readonly AppDbContext _context;

        public UserService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<User> AddUserAsync(User user)
        {
            _context.Users.Add(user); // Línea 19
            await _context.SaveChangesAsync();
            return user;
        }

        public async Task<User?> GetUserByIdAsync(int id)
        {
            return await _context.Users.FindAsync(id);
        }

        public async Task<List<User>> GetAllUsersAsync()
        {
            return await _context.Users.ToListAsync(); // Línea 29
        }
    }
}