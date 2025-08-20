using EstudioVirtualMusica.API.Entities;

namespace EstudioVirtualMusica.API.Contracts
{
    public interface IUserService
    {
        Task<List<User>> GetAllUsersAsync();
        Task<User?> GetUserByIdAsync(int id);
        Task AddUserAsync(User user);
    }
}
