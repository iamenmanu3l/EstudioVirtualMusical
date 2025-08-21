import type { FC } from "react";
import { Card, CardHeader, CardContent } from "../components";
import { motion } from "framer-motion";

interface Key {
  note: string;
  color: "white" | "black";
  soundUrl: string;
}

export const Piano: FC = () => {
  const keys: Key[] = [
    { note: "C", color: "white", soundUrl: "/public/sounds/A0vH.flac" },
    { note: "C#", color: "black", soundUrl: "/public/sounds/A0vL.flac" },
    { note: "D", color: "white", soundUrl: "/public/sounds/A1vH.flac" },
    { note: "D#", color: "black", soundUrl: "/public/sounds/A1vL.flac" },
    { note: "E", color: "white", soundUrl: "/public/sounds/A2vH.flac" },
    { note: "F", color: "white", soundUrl: "/public/sounds/A2vL.flac" },
    { note: "F#", color: "black", soundUrl: "/public/sounds/A3vL.flac" },
    { note: "G", color: "white", soundUrl: "/public/sounds/A3vL.flac" },
    { note: "G#", color: "black", soundUrl: "/public/sounds/A4vL.flac" },
    { note: "A", color: "white", soundUrl: "/public/sounds/A4vL.flac" },
    { note: "A#", color: "black", soundUrl: "/public/sounds/A5vL.flac" },
    { note: "B", color: "white", soundUrl: "/public/sounds/A5vL.flac" },
  ];

  const playSound = (url: string) => {
    const audio = new Audio(url);
    audio.currentTime = 0; // Reinicia si se toca varias veces
    audio.play();
  };

  return (
    <Card>
      <CardHeader>Piano Virtual</CardHeader>
      <CardContent>
        <div className="relative flex items-end h-48">
          {/* Teclas blancas */}
          <div className="flex z-0">
            {keys.filter(k => k.color === "white").map((key) => (
              <motion.button
                whileTap={{ scale: 0.95, backgroundColor: "#e5e5e5" }}
                key={key.note}
                className="w-14 h-48 border border-gray-500 bg-gradient-to-b from-white to-gray-200 shadow-md rounded-b-md relative z-0"
                onClick={() => playSound(key.soundUrl)}
              >
                <span className="absolute bottom-1 text-xs text-gray-600">
                  {key.note}
                </span>
              </motion.button>
            ))}
          </div>

          {/* Teclas negras */}
          <div className="absolute left-0 top-0 flex z-10 ml-10">
            {keys.filter(k => k.color === "black").map((key, index) => (
              <motion.button
                whileTap={{ scale: 0.9, backgroundColor: "#222" }}
                key={key.note}
                className="w-10 h-28 bg-black text-white shadow-lg rounded-b-md -ml-5 z-10 relative"
                style={{ marginLeft: index === 0 ? 0 : -20 }}
                onClick={() => playSound(key.soundUrl)}
              >
                <span className="absolute bottom-1 text-[10px]">{key.note}</span>
              </motion.button>
            ))}
          </div>
        </div>
        <p className="mt-4 text-sm text-gray-600">
          Haz un Dembow
        </p>
      </CardContent>
    </Card>
  );
};
