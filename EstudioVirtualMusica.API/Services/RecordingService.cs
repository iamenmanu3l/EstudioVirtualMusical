using EstudioVirtualMusica.API.Data;
using EstudioVirtualMusica.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EstudioVirtualMusica.API.Services
{
    public class RecordingService
    {
        private readonly AppDbContext _context;

        public RecordingService(AppDbContext context)
        {
            _context = context;
        }

        // Sobrecarga: crea un Recording a partir de fileName y byte[] audioData
        public async Task<Recording> AddRecordingAsync(string fileName, byte[] audioData)
        {
            var recording = new Recording
            {
                FileName = fileName,
                AudioData = audioData,
                CreatedAt = DateTime.UtcNow
            };

            _context.Recordings.Add(recording);
            await _context.SaveChangesAsync();
            return recording;
        }

        // Sobrecarga: crea un Recording a partir de un objeto Recording
        public async Task<Recording> AddRecordingAsync(Recording recording)
        {
            recording.CreatedAt = DateTime.UtcNow;
            _context.Recordings.Add(recording);
            await _context.SaveChangesAsync();
            return recording;
        }

        public async Task<Recording?> GetRecordingByIdAsync(int id)
        {
            return await _context.Recordings.FirstOrDefaultAsync(r => r.Id == id);
        }

        public async Task<List<Recording>> GetAllRecordingsAsync()
        {
            return await _context.Recordings.OrderByDescending(r => r.CreatedAt).ToListAsync();
        }
    }
}
