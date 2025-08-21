namespace EstudioVirtualMusica.API.Models
{
    public class Recording
    {
        public int Id { get; set; }
        public string FileName { get; set; } = string.Empty;
        public byte[] AudioData { get; set; } = Array.Empty<byte>();
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public Recording() { } // Constructor vacío para EF
    }
}
