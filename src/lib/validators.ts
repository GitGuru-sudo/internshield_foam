export function validateEmail(email: string): boolean {
  return /^[^\s@]+@gmail\.com$/i.test(email.trim());
}

export function validateMessage(msg: string): boolean {
  return msg.trim().length >= 20;
}
