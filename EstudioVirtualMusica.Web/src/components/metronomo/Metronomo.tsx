import type { FC } from "react";
import { Card, CardHeader, CardContent } from "../components";

export const Metronomo: FC = () => {
  return (
    <Card>
      <CardHeader>Metrónomo</CardHeader>
      <CardContent>
        <p>Configura BPM y comienza a practicar con el ritmo.</p>
      </CardContent>
    </Card>
  );
};
