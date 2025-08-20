export async function getWeather() {
  try {
    const res = await fetch('/api/WeatherForecast');
    if (!res.ok) throw new Error('Error al obtener WeatherForecast');
    return res.json();
  } catch (err) {
    console.error(err);
    throw err;
  }
}

export async function getHealth() {
  try {
    const res = await fetch('/api/Health'); // Crea un endpoint Health en tu backend
    if (!res.ok) throw new Error('Error al obtener Health');
    return res.json();
  } catch (err) {
    console.error(err);
    throw err;
  }
}
