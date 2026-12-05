import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Problems, Services, Portfolio, Extras, Offers, Method, Why, Faq } from "@/components/site/Sections";
import { Contact } from "@/components/site/Contact";
import { Footer, WhatsAppFab } from "@/components/site/Footer";

const title = "Kora Digital | Sites web, boutiques et parcours WhatsApp";
const description = "Kora Digital aide les commerçants, entrepreneurs et PME à présenter leurs offres, organiser leurs commandes WhatsApp et simplifier leur présence digitale.";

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
