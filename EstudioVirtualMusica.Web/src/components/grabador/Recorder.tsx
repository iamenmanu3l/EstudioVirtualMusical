import { useState, useRef, useEffect } from "react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Square, Save, Mic } from "lucide-react";

interface Recording {
  id: string;
  name: string;
  url: string;
}

export const Recorder = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [recordingName, setRecordingName] = useState("");

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);

  useEffect(() => {
    fetchRecordings();
  }, []);

  const fetchRecordings = async () => {
    try {
      const response = await fetch("http://localhost:5252/api/recordings");
      if (!response.ok) throw new Error("Error al obtener grabaciones");

      const data: { id: number; fileName: string }[] = await response.json();

      const recordingsWithUrl: Recording[] = data.map(r => ({
        id: r.id.toString(),
        name: r.fileName,
        url: `http://localhost:5252/api/recordings/${r.id}/audio`,
      }));

      setRecordings(recordingsWithUrl);
    } catch (error) {
      console.error("Error al cargar grabaciones:", error);
      alert("No se pudieron cargar las grabaciones. Revisa la conexión con la API.");
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);

      mediaRecorderRef.current.ondataavailable = (e: BlobEvent) => {
        if (e.data.size > 0) chunks.current.push(e.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunks.current, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        setAudioURL(url);
        setAudioBlob(blob);
        chunks.current = [];
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error al iniciar grabación:", err);
      alert("No se pudo iniciar la grabación. Revisa los permisos de audio.");
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  const saveRecording = async () => {
    if (!audioBlob || !recordingName.trim()) {
      alert("Por favor, proporciona un nombre y graba un audio primero.");
      return;
    }

    try {
      const formData = new FormData();
      // Nombres de campos en minúscula para coincidir con backend
      formData.append("fileName", recordingName);
      formData.append("audioFile", audioBlob, `${recordingName}.webm`);

      const response = await fetch("http://localhost:5252/api/recordings", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || response.statusText);
      }

      const savedRecording: Recording = await response.json();

      // Refrescar la lista de grabaciones automáticamente
      setRecordings(prev => [...prev, savedRecording]);

      setRecordingName("");
      setAudioURL(null);
      setAudioBlob(null);
    } catch (err) {
      const error = err as Error;
      console.error("Error al guardar:", error);
      alert(`Error al guardar: ${error.message}`);
    }
  };

  return (
    <Card className="p-4">
      <CardHeader>
        <h2 className="text-xl font-bold">🎤 Grabador</h2>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Controles de grabación */}
          <div className="flex items-center gap-4">
            {!isRecording ? (
              <Button onClick={startRecording} className="flex items-center gap-2">
                <Mic className="w-4 h-4" /> Iniciar grabación
              </Button>
            ) : (
              <Button variant="destructive" onClick={stopRecording} className="flex items-center gap-2">
                <Square className="w-4 h-4" /> Detener
              </Button>
            )}
          </div>

          {/* Reproducción y guardado */}
          {audioURL && (
            <div className="space-y-2">
              <audio controls src={audioURL} className="w-full"></audio>
              <div className="flex gap-2">
                <Input
                  placeholder="Nombre de la grabación"
                  value={recordingName}
                  onChange={(e) => setRecordingName(e.target.value)}
                />
                <Button onClick={saveRecording} className="flex items-center gap-2">
                  <Save className="w-4 h-4" /> Guardar
                </Button>
              </div>
            </div>
          )}

          {/* Lista de grabaciones */}
          <ScrollArea className="h-48 border rounded-md p-2">
            {recordings.length === 0 ? (
              <p className="text-gray-500 text-sm">No hay grabaciones guardadas.</p>
            ) : (
              <ul className="space-y-2">
                {recordings.map((rec) => (
                  <li key={rec.id} className="flex items-center justify-between border-b pb-1">
                    <span>{rec.name}</span>
                    <audio controls src={rec.url} className="w-48"></audio>
                  </li>
                ))}
              </ul>
            )}
          </ScrollArea>
        </div>
      </CardContent>
    </Card>
  );
};
