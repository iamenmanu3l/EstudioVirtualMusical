using Microsoft.AspNetCore.Mvc;

namespace EstudioVirtualMusica.API.Controllers
{
    [ApiController]
    [Route("health")]
    public class HealthController : ControllerBase
    {
        [HttpGet]
        public IActionResult Get()
        {
            return Ok(new
            {
                status = "API funcionando 🚀",
                timestamp = DateTime.UtcNow
            });
        }
    }
}
