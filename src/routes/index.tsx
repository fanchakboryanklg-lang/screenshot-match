import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Problems, Services, Domains, Portfolio, Extras, Offers, Method, Why, Faq } from "@/components/site/Sections";
import { Contact } from "@/components/site/Contact";
import { Footer, WhatsAppFab } from "@/components/site/Footer";

const title = "Kora Digital | Agence digitale en Afrique francophone";
const description = "Agence digitale pour commerçants, entrepreneurs et PME d'Afrique francophone : sites vitrines, boutiques simples, parcours de commande WhatsApp, branding, SEO et maintenance encadrée.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problems />
        <Services />
        <Domains />
        <Portfolio />
        <Extras />
        <Offers />
        <Method />
        <Why />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
