export type QuoteForm = { name: string; company: string; whatsapp: string; service: string; need: string };

export function validateQuote(form: QuoteForm) {
  const errors: Partial<Record<keyof QuoteForm, string>> = {};
  if (form.name.trim().length < 2) errors.name = "Indiquez votre nom et prénom.";
  if (form.company.trim().length < 2) errors.company = "Indiquez le nom de votre entreprise ou activité.";
  const digits = form.whatsapp.replace(/\D/g, "");
  if (!/^\+?[\d\s().-]+$/.test(form.whatsapp.trim()) || digits.length < 8 || digits.length > 15)
    errors.whatsapp = "Entrez un numéro valide, de préférence avec l'indicatif (ex. +235).";
  if (form.need.trim().length < 15) errors.need = "Décrivez votre besoin en quelques mots (15 caractères minimum).";
  return errors;
}

export function buildQuoteMessage(form: QuoteForm) {
  return [
    "Bonjour Kora Digital, je souhaite échanger sur mon projet.",
    "",
    `• Nom : ${form.name.trim()}`,
    `• Entreprise / activité : ${form.company.trim()}`,
    `• WhatsApp : ${form.whatsapp.trim()}`,
    ...(form.service ? [`• Sujet : ${form.service}`] : []),
    "",
    "Mon besoin principal :",
    form.need.trim(),
  ].join("\n");
}
