import type { Weather } from "../types/weather";

export async function getWeather(city: string): Promise<Weather> {
  const geoResponse = await fetch( `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);

  if (!geoResponse.ok) {
    throw new Error("Unable to find city");
  }
  const geoData = await geoResponse.json();

  if (!geoData.results?.length) {
    throw new Error("City not found");
  }
  const location = geoData.results[0];
  
  const response = await fetch( `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`);
  if (!response.ok) {
    throw new Error("Unable to fetch weather");
  }
  const data = await response.json();

  return {
    city: location.name,
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    windSpeed: data.current.wind_speed_10m
  }

}

//1.12.00
