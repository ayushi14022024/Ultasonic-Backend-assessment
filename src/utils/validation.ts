export const validateAuth = (email: string, password: string): boolean => {
  return email.includes("@") && password.length >= 8;
};