export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isWhitespaceOnly(value: string): boolean {
  return value.trim().length === 0;
}

export function sanitizeText(value: string): string {
  return value.trim();
}

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export function generateMockOtp(length = 6): string {
  return Array.from({ length }, () =>
    Math.floor(Math.random() * 10),
  ).join("");
}