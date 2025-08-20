using System;
using System.ComponentModel.DataAnnotations;

namespace EstudioVirtualMusica.API.Models
{
    public class Recording
    {
        public int Id { get; set; }

        [Required]
        public string FileName { get; set; } = string.Empty;

        [Required]
        public byte[] AudioData { get; set; } = Array.Empty<byte>();

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
