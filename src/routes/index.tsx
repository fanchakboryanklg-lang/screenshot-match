import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Services, Extras, Journey, Offers, Method, Why, Faq } from "@/components/site/Sections";
import { Contact } from "@/components/site/Contact";
import { Footer, WhatsAppFab } from "@/components/site/Footer";

const title = "Kora Digital | Création de sites web, boutiques et solutions WhatsApp";
const description = "Kora Digital accompagne les entreprises et commerçants dans la création de sites web, boutiques en ligne, parcours WhatsApp Business et maintenance digitale.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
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
        <Services />
        <Extras />
        <Journey />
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
