import type { FC } from "react";
import { useState, useEffect } from "react";
import { Card, CardHeader, CardContent } from "../components";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { Button } from "../../components/ui/button";

interface Lesson {
  id: number;
  title: string;
  description: string;
  content: string;
}

export const Lessons: FC = () => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");

  // Cargar lecciones existentes
  useEffect(() => {
    fetchLessons();
  }, []);

  const fetchLessons = async () => {
    try {
      const res = await fetch("/api/lessons");
      const data: Lesson[] = await res.json();
      setLessons(data);
    } catch (err) {
      console.error("Error al cargar lecciones:", err);
    }
  };

  // Crear nueva lección
  const addLesson = async () => {
    if (!title.trim() || !description.trim() || !content.trim()) {
      alert("Todos los campos son requeridos");
      return;
    }

    try {
      const res = await fetch("/api/lessons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, content }),
      });

      if (!res.ok) throw new Error("Error al guardar la lección");

      const newLesson: Lesson = await res.json();

      setLessons([...lessons, newLesson]);
      setTitle("");
      setDescription("");
      setContent("");
    } catch (err) {
      console.error(err);
      alert("No se pudo guardar la lección");
    }
  };

  return (
    <div className="space-y-6">
      {/* Formulario para nueva lección */}
      <Card>
        <CardHeader>Crear Nueva Lección</CardHeader>
        <CardContent className="space-y-2">
          <Input
            placeholder="Título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Input
            placeholder="Descripción"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <Textarea
            placeholder="Contenido"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <Button onClick={addLesson}>Guardar Lección</Button>
        </CardContent>
      </Card>

      {/* Listado de lecciones */}
      {lessons.map((lesson) => (
        <Card key={lesson.id}>
          <CardHeader>{lesson.title}</CardHeader>
          <CardContent>
            <p>{lesson.description}</p>
            <div>{lesson.content}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
