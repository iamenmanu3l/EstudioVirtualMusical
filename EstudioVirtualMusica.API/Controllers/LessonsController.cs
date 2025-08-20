using Microsoft.AspNetCore.Mvc;
using EstudioVirtualMusica.API.Services;
using EstudioVirtualMusica.API.Models;

namespace EstudioVirtualMusica.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LessonsController : ControllerBase
    {
        private readonly LessonService _lessonService;

        public LessonsController(LessonService lessonService)
        {
            _lessonService = lessonService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var lessons = await _lessonService.GetAllLessonsAsync();
            return Ok(lessons);
        }

        [HttpPost]
        public async Task<IActionResult> AddLesson([FromBody] Lesson lesson)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var createdLesson = await _lessonService.AddLessonAsync(lesson);
            return Ok(createdLesson);
        }
    }
}
