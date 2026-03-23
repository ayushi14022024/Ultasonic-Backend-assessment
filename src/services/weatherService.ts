import axios from "axios";
import { retry } from "./retryService";

const cache = new Map<string, { data: any; timestamp: number }>();

export const getWeather = async (city: string) => {
  const now = Date.now();

  if (cache.has(city)) {
    const cached = cache.get(city)!;
    if (now - cached.timestamp < 60000) {
      return cached.data;
    }
  }

  try {
    const data = await retry(async () => {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=mock_key`
      );
      return res.data;
    });

    cache.set(city, { data, timestamp: now });

    return data;
  } catch (err: any) {
    console.error("Weather API Error:", err.message);
 return {
    name: city,
    main: { temp: 300 },
    weather: [{ main: "Clouds" }],
  };
  }
};