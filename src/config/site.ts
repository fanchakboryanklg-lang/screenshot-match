// Single place for every editable agency detail. Leave a value empty ("") until the real one is known:
// the UI hides empty contact fields instead of inventing them.
export const siteConfig = {
  name: "Kora Digital",
  tagline: "Sites web, parcours WhatsApp & maintenance",
  // International format without "+" or spaces, e.g. "235XXXXXXXX". Empty = WhatsApp buttons open WhatsApp without a recipient.
  whatsappNumber: "23568396769",
  email: "",
  phone: "",
  address: "",
  socials: [] as { label: string; url: string }[],
  legal: {
    companyName: "Kora Digital",
    registration: "",
    legalNoticeUrl: "",
    privacyUrl: "",
  },
  technologies: ["WordPress", "WooCommerce", "Shopify", "React", "WhatsApp Business", "Brevo"],
};

export function whatsappUrl(message?: string) {
  const base = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}`
    : "https://wa.me/";
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
