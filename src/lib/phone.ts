// הופך מספר טלפון ישראלי (050-1234567) לפורמט בינלאומי הנדרש ע"י wa.me (9725XXXXXXXX).
export function toWhatsAppNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("0") ? `972${digits.slice(1)}` : digits;
}
