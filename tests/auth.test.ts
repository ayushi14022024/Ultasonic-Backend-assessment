import { handler } from "../src/handlers/authHandler";

describe("Auth Lambda", () => {
  it("should return success for valid input", async () => {
    const event = {
      body: JSON.stringify({
        email: "test@mail.com",
        password: "12345678",
      }),
    };

    const res = await handler(event);

    expect(res.success).toBe(true);
    expect(res.token).toBe("mockToken123");
  });

  it("should fail for invalid input", async () => {
    const event = {
      body: JSON.stringify({
        email: "invalid",
        password: "123",
      }),
    };

    const res = await handler(event);

    expect(res.success).toBe(false);
  });
});