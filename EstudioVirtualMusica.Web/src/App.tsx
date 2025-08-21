import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardContent,
} from "@/components/ui/card";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Home,
  Mic,
  BookOpen,
  Clock,
  Piano as PianoIcon,
  Activity,
  Menu,
} from "lucide-react";

import { Lessons } from "./components/lessons/Lessons";
import { Metronomo } from "./components/metronomo/Metronomo";
import { Piano } from "./components/piano/Piano";
import { Recorder } from "./components/grabador/Recorder";
import { EstadoApi } from "./components/estadoapi/estadoapi";

export default function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-50">
        <aside className="hidden md:flex w-64 bg-white shadow-lg flex-col p-4">
          <h1 className="text-2xl font-bold mb-6">🎵 Estudio Virtual</h1>
          <nav className="flex flex-col space-y-2">
            <LinkItem to="/" icon={<Home size={18} />} label="Inicio" />
            <LinkItem to="/recorder" icon={<Mic size={18} />} label="Grabador" />
            <LinkItem to="/lessons" icon={<BookOpen size={18} />} label="Lessons" />
            <LinkItem to="/metronomo" icon={<Clock size={18} />} label="Metrónomo" />
            <LinkItem to="/piano" icon={<PianoIcon size={18} />} label="Piano" />
            <LinkItem to="/estadoapi" icon={<Activity size={18} />} label="Estado API" />
          </nav>
        </aside>
        <div className="md:hidden p-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64">
              <SheetHeader>
                <SheetTitle className="text-xl font-bold">🎵 Estudio Virtual</SheetTitle>
              </SheetHeader>
              <Separator className="my-4" />
              <nav className="flex flex-col space-y-2">
                <LinkItem to="/" icon={<Home size={18} />} label="Inicio" />
                <LinkItem to="/recorder" icon={<Mic size={18} />} label="Grabador" />
                <LinkItem to="/lessons" icon={<BookOpen size={18} />} label="Lessons" />
                <LinkItem to="/metronomo" icon={<Clock size={18} />} label="Metrónomo" />
                <LinkItem to="/piano" icon={<PianoIcon size={18} />} label="Piano" />
                <LinkItem to="/estadoapi" icon={<Activity size={18} />} label="Estado API" />
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        <main className="flex-1 p-6 overflow-y-auto">
          <Routes>
            <Route
              path="/"
              element={
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="hover:shadow-lg transition">
                    <CardHeader>
                      <h2 className="text-xl font-semibold">🎤 Grabador</h2>
                    </CardHeader>
                    <CardContent>
                      <p>Accede al grabador de audio.</p>
                      <Link
                        to="/recorder"
                        className="text-blue-500 hover:underline"
                      >
                        Ir al grabador →
                      </Link>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-lg transition">
                    <CardHeader>
                      <h2 className="text-xl font-semibold">☀️ Clima</h2>
                    </CardHeader>
                    <CardContent>
                      <p>Consulta el pronóstico del tiempo.</p>
                      <Link
                        to="/weather"
                        className="text-blue-500 hover:underline"
                      >
                        Ver clima →
                      </Link>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-lg transition">
                    <CardHeader>
                      <h2 className="text-xl font-semibold">⚙️ Estado API</h2>
                    </CardHeader>
                    <CardContent>
                      <p>Monitorea la conexión de la API.</p>
                      <Link
                        to="/health"
                        className="text-blue-500 hover:underline"
                      >
                        Revisar estado →
                      </Link>
                    </CardContent>
                  </Card>
                </div>
              }
            />
            <Route path="/lessons" element={<Lessons />} />
            <Route path="/metronomo" element={<Metronomo />} />
            <Route path="/piano" element={<Piano />} />
            <Route path="/recorder" element={<Recorder />} />
            <Route path="/estadoapi" element={<EstadoApi/>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

/* Componente auxiliar para links con iconos */
function LinkItem({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}
