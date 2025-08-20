import type { FC } from "react";
import { Card, CardHeader, CardContent } from "../components";

interface Key {
  note: string;
  color: "white" | "black";
  soundUrl: string;
}

export const Piano: FC = () => {
  const keys: Key[] = [
    { note: "C", color: "white", soundUrl: "/sounds/C.mp3" },
    { note: "C#", color: "black", soundUrl: "/sounds/Csharp.mp3" },
    { note: "D", color: "white", soundUrl: "/sounds/D.mp3" },
    { note: "D#", color: "black", soundUrl: "/sounds/Dsharp.mp3" },
    { note: "E", color: "white", soundUrl: "/sounds/E.mp3" },
    { note: "F", color: "white", soundUrl: "/sounds/F.mp3" },
    { note: "F#", color: "black", soundUrl: "/sounds/Fsharp.mp3" },
    { note: "G", color: "white", soundUrl: "/sounds/G.mp3" },
    { note: "G#", color: "black", soundUrl: "/sounds/Gsharp.mp3" },
    { note: "A", color: "white", soundUrl: "/sounds/A.mp3" },
    { note: "A#", color: "black", soundUrl: "/sounds/Asharp.mp3" },
    { note: "B", color: "white", soundUrl: "/sounds/B.mp3" },
  ];

  const playSound = (url: string) => {
    const audio = new Audio(url);
    audio.play();
  };

  return (
    <Card>
      <CardHeader>Piano Virtual</CardHeader>
      <CardContent>
        <div className="relative flex items-end h-40">
          {/* Teclas blancas */}
          <div className="flex z-0">
            {keys.filter(k => k.color === "white").map((key) => (
              <button
                key={key.note}
                className="w-12 h-40 border border-gray-700 bg-white relative z-0"
                onClick={() => playSound(key.soundUrl)}
              >
                {key.note}
              </button>
            ))}
          </div>

          {/* Teclas negras */}
          <div className="absolute left-0 top-0 flex z-10 ml-6">
            {keys.filter(k => k.color === "black").map((key, index) => (
              <button
                key={key.note}
                className="w-8 h-24 bg-black text-white border border-gray-900 -ml-4 z-10 relative"
                style={{ marginLeft: index === 0 ? 0 : -16 }}
                onClick={() => playSound(key.soundUrl)}
              >
                {key.note}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-4">Haz clic en las teclas para tocar notas.</p>
      </CardContent>
    </Card>
  );
};
