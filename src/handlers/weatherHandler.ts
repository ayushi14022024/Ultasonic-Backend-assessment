import { getWeather } from "../services/weatherService";

export const handler = async (event: any) => {
  try {
    const { city } = JSON.parse(event.body);

    if (!city) {
      return {
        error: "VALIDATION_ERROR",
        message: "City is required",
      };
    }

    const data = await getWeather(city);

    return {
      city: data.name,
      temp: Math.round(data.main.temp - 273.15),
      conditions: data.weather[0].main,
    };
  } catch (err: any) {
    return err;
  }
};