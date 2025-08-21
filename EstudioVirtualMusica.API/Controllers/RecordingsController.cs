using EstudioVirtualMusica.API.Models;
using EstudioVirtualMusica.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace EstudioVirtualMusica.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RecordingsController : ControllerBase
    {
        private readonly RecordingService _recordingService;

        public RecordingsController(RecordingService recordingService)
        {
            _recordingService = recordingService;
        }

        // POST: api/recordings
        [HttpPost]
        public async Task<IActionResult> AddRecording([FromForm] string fileName, [FromForm] IFormFile audioFile)
        {
            if (audioFile == null || audioFile.Length == 0)
                return BadRequest("El archivo de audio es requerido.");

            using var memoryStream = new MemoryStream();
            await audioFile.CopyToAsync(memoryStream);
            var audioData = memoryStream.ToArray();

            var recording = await _recordingService.AddRecordingAsync(fileName, audioData);

            return Ok(new
            {
                id = recording.Id,
                name = recording.FileName,
                url = $"/api/recordings/{recording.Id}/audio"
            });
        }

        // GET: api/recordings
        [HttpGet]
        public async Task<IActionResult> GetAllRecordings()
        {
            var recordings = await _recordingService.GetAllRecordingsAsync();
            // Mapear a JSON simple
            var result = recordings.Select(r => new
            {
                id = r.Id,
                name = r.FileName,
                url = $"/api/recordings/{r.Id}/audio"
            });
            return Ok(result);
        }

        // GET: api/recordings/{id}/audio
        [HttpGet("{id}/audio")]
        public async Task<IActionResult> GetAudioFile(int id)
        {
            var recording = await _recordingService.GetRecordingByIdAsync(id);
            if (recording == null || recording.AudioData == null)
                return NotFound();

            return File(recording.AudioData, "audio/webm", recording.FileName);
        }
    }
}
