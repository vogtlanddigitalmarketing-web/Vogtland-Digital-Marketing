const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

export function isBlank(value: FormDataEntryValue | null): boolean {
  return typeof value !== "string" || value.trim().length === 0;
}
