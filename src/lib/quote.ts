export type QuoteForm = { name: string; company: string; whatsapp: string; service: string; need: string };

export function validateQuote(f: QuoteForm) {
  const e: Partial<Record<keyof QuoteForm, string>> = {};
  if (f.name.trim().length < 2) e.name = "Indiquez votre nom et prénom.";
  if (f.company.trim().length < 2) e.company = "Indiquez le nom de votre entreprise ou activité.";
  const digits = f.whatsapp.replace(/\D/g, "");
  if (!/^\+?[\d\s().-]+$/.test(f.whatsapp.trim()) || digits.length < 8 || digits.length > 15)
    e.whatsapp = "Entrez un numéro valide, de préférence avec l'indicatif (ex. +235).";
  if (!f.service) e.service = "Choisissez le service ou l'offre qui vous intéresse.";
  if (f.need.trim().length < 15) e.need = "Décrivez votre besoin en quelques phrases (15 caractères minimum).";
  return e;
}

export function buildQuoteMessage(f: QuoteForm) {
  return [
    "Bonjour Kora Digital, je souhaite obtenir un devis.",
    "",
    `• Nom : ${f.name.trim()}`,
    `• Entreprise / activité : ${f.company.trim()}`,
    `• WhatsApp : ${f.whatsapp.trim()}`,
    `• Service recherché : ${f.service}`,
    "",
    "Mon besoin :",
    f.need.trim(),
  ].join("\n");
}
