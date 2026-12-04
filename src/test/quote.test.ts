import { describe, it, expect } from "vitest";
import { validateQuote, buildQuoteMessage } from "@/lib/quote";
import { whatsappUrl } from "@/config/site";

const ok = { name: "Awa Mahamat", company: "Boutique Awa", whatsapp: "+235 66 00 00 00", service: "Création de site vitrine", need: "Je veux un site pour présenter mes services." };

describe("quote form", () => {
  it("accepts a complete form", () => expect(validateQuote(ok)).toEqual({}));
  it("rejects a too-short phone number", () => expect(validateQuote({ ...ok, whatsapp: "123" }).whatsapp).toBeDefined());
  it("requires a service", () => expect(validateQuote({ ...ok, service: "" }).service).toBeDefined());
  it("encodes the message for WhatsApp", () => {
    const url = whatsappUrl(buildQuoteMessage({ ...ok, need: "Site & boutique ?" }));
    expect(url).toContain("%26");
    expect(decodeURIComponent(url.split("text=")[1]!)).toContain("Site & boutique ?");
  });
});
