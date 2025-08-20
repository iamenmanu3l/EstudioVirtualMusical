// Models/InteractiveLesson.cs
namespace EstudioVirtualMusica.API.Models
{
    public abstract class InteractiveLesson : Lesson
    {
        public InteractiveLesson(string title, string description, string content)
            : base(title, description, content) { }

        public abstract void StartExercise();
        public abstract bool CheckAnswer(string answer);
    }
}

// Models/PianoLesson.cs
namespace EstudioVirtualMusica.API.Models
{
    public class PianoLesson : InteractiveLesson
    {
        public PianoLesson(string title, string description, string content)
            : base(title, description, content) { }

        public override void StartExercise()
        {
            // Ejemplo: iniciar ejercicio interactivo
            Console.WriteLine("Ejercicio de piano iniciado");
        }

        public override bool CheckAnswer(string answer)
        {
            // Ejemplo: respuesta correcta
            return answer.ToLower() == "correcto";
        }
    }
}
