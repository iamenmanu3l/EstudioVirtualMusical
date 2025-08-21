using EstudioVirtualMusica.API.Data;
using EstudioVirtualMusica.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EstudioVirtualMusica.API.Services
{
    public class LessonService
    {
        private readonly AppDbContext _context;

        public LessonService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<Lesson>> GetAllLessonsAsync()
        {
            return await _context.Lessons
                .OrderByDescending(l => l.CreatedAt)
                .ToListAsync();
        }

        public async Task<Lesson> AddLessonAsync(Lesson lesson)
        {
            _context.Lessons.Add(lesson);
            await _context.SaveChangesAsync();
            return lesson;
        }
    }
}
