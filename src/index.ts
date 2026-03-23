import { handler as authHandler } from "./handlers/authHandler";
import { handler as weatherHandler } from "./handlers/weatherHandler";

const run = async () => {
  console.log("Auth Test:");

  const authRes = await authHandler({
    body: JSON.stringify({
      email: "test@mail.com",
      password: "12345678",
    }),
  });

  console.log(authRes);

  console.log("\nWeather Test:");

  const weatherRes = await weatherHandler({
    body: JSON.stringify({ city: "London" }),
  });

  console.log(weatherRes);
};

run();