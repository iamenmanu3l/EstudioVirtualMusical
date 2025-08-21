import { useEffect, useState } from "react";
import { Card, CardHeader, CardContent } from "../components";

export const EstadoApi = () => {
  const [estado, setEstado] = useState<"activo" | "inactivo" | "cargando">("cargando");

  useEffect(() => {
    const verificarApi = async () => {
      try {
        // Intentar primero /api/, si falla intenta /
        let respuesta = await fetch("http://localhost:5252/api/");
        if (!respuesta.ok) {
          respuesta = await fetch("http://localhost:5252/");
        }

        if (respuesta.ok) {
          setEstado("activo");
        } else {
          setEstado("inactivo");
        }
      } catch {
        setEstado("inactivo");
      }
    };

    verificarApi();

    // Revisión automática cada 10 segundos
    const intervalo = setInterval(verificarApi, 10000);
    return () => clearInterval(intervalo);
  }, []);

  const getColor = () => {
    switch (estado) {
      case "activo":
        return "text-green-600 font-bold";
      case "inactivo":
        return "text-red-600 font-bold";
      default:
        return "text-gray-500";
    }
  };

  return (
    <Card>
      <CardHeader>Estado de la API</CardHeader>
      <CardContent>
        <p className={getColor()}>
          {estado === "cargando"
            ? "⏳ Verificando conexión..."
            : estado === "activo"
            ? "✅ API en funcionamiento"
            : "❌ API desconectada"}
        </p>
      </CardContent>
    </Card>
  );
};
