export const PHONE_DISPLAY = "+234 806 980 0287";
export const PHONE_TEL = "+2348069800287";
export const PHONE_WHATSAPP = "2348069800287";
export const EMAIL = "info@limelightenergyps.com";

export const BUSINESS_HOURS = [
  { day: "Monday – Friday", hours: "8:00 AM – 7:00 PM" },
  { day: "Saturday", hours: "9:00 AM – 5:00 PM" },
  { day: "Sunday", hours: "By appointment" },
];

export function buildTelLink() {
  return `tel:${PHONE_TEL}`;
}

export function buildWhatsAppLink(message?: string) {
  const base = `https://wa.me/${PHONE_WHATSAPP}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
