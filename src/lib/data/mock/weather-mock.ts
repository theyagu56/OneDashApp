export function getMockWeather(city: string) {
  return {
    city,
    temperature: 78,
    condition: "Partly Cloudy",
    high: 84,
    low: 67,
    hourly: [
      { time: "2 PM", temperature: 79 },
      { time: "4 PM", temperature: 81 },
      { time: "6 PM", temperature: 76 },
    ],
    tomorrow: {
      high: 86,
      low: 69,
      condition: "Sunny",
    },
    evening: {
      temperature: 72,
      condition: "Clear",
    },
  };
}
