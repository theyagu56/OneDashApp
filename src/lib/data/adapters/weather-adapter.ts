import { getMockWeather } from "@/lib/data/mock/weather-mock";

export async function getWeatherData(city: string) {
  return getMockWeather(city);
}
