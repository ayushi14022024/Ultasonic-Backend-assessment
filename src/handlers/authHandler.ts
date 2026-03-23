import { AuthInput, AuthResponse } from "../types";
import { validateAuth } from "../utils/validation";

export const handler = async (event: any): Promise<AuthResponse> => {
  const body: AuthInput = JSON.parse(event.body);

  const isValid = validateAuth(body.email, body.password);

  if (!isValid) {
    return {
      success: false,
      error: "Invalid email or password",
    };
  }

  return {
    success: true,
    token: "mockToken123",
  };
};