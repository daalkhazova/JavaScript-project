const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9\s()-]{10,20}$/;
const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

export function validateLogin(login: string): boolean {
  return emailPattern.test(login) || phonePattern.test(login);
}

export function validatePassword(password: string): boolean {
  return passwordPattern.test(password);
}
