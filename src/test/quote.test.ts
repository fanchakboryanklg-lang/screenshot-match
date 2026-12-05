import { describe, it, expect } from "vitest";
import { validateQuote, buildQuoteMessage } from "@/lib/quote";
import { whatsappUrl } from "@/config/site";

const valid = { name: "Awa Mahamat", company: "Boutique Awa", whatsapp: "+235 66 00 00 00", service: "Création de site vitrine", need: "Je veux un site pour présenter mes services." };

describe("quote form", () => {
  it("accepts a complete form", () => expect(validateQuote(valid)).toEqual({}));
  it("rejects a too-short phone number", () => expect(validateQuote({ ...valid, whatsapp: "123" }).whatsapp).toBeDefined());
  it("allows a general request without a preselected service", () => expect(validateQuote({ ...valid, service: "" })).toEqual({}));
  it("requires a sufficiently detailed need", () => expect(validateQuote({ ...valid, need: "Un site" }).need).toBeDefined());
  it("omits the service line when no service was selected", () => expect(buildQuoteMessage({ ...valid, service: "" })).not.toContain("• Sujet"));
  it("targets the agency WhatsApp number", () => expect(whatsappUrl("Bonjour")).toContain("wa.me/23568396769"));
  it("encodes the message for WhatsApp", () => {
    const url = whatsappUrl(buildQuoteMessage({ ...valid, need: "Site & boutique ?" }));
    expect(url).toContain("%26");
    expect(decodeURIComponent(url.split("text=")[1]!)).toContain("Site & boutique ?");
  });
});
