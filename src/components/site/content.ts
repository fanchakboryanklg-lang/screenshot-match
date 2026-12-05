import {
  Globe, ShoppingBag, MessageCircle, Wrench, Gauge, Clapperboard, Search, Mail, Send, CreditCard,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  id: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  problem: string;
  benefits: string[];
  items: string[];
  position: string;
  note?: string;
};

export const coreServices: Service[] = [
  {
    id: "vitrine", icon: Globe, title: "Création de site vitrine",
    desc: "Un site clair et professionnel pour présenter votre activité et être contacté facilement.",
    problem: "Votre entreprise est difficile à trouver ou son image ne reflète pas la qualité de votre travail.",
    benefits: ["Présenter son activité", "Valoriser ses offres", "Renforcer sa crédibilité", "Faciliter les demandes de contact"],
    items: ["Pages essentielles", "Design responsive", "Présentation des services", "Formulaire de contact", "Bouton WhatsApp", "Mise en ligne"],
    position: "PME, prestataires et entrepreneurs",
  },
  {
    id: "boutique", icon: ShoppingBag, title: "Création de boutique en ligne simple",
    desc: "Un catalogue en ligne pour présenter vos produits et recevoir des commandes.",
    problem: "Vos clients doivent multiplier les messages pour connaître vos produits, leurs caractéristiques et leur disponibilité.",
    benefits: ["Organiser les produits", "Présenter les prix et informations", "Faciliter les commandes", "Simplifier la découverte des offres"],
    items: ["Catalogue", "Fiches produits", "Panier ou commande selon la solution", "Pages légales de base à fournir et valider", "Prise de contact", "Formation à l'utilisation"],
    position: "Commerçants et vendeurs de produits",
  },
  {
    id: "whatsapp", icon: MessageCircle, title: "WhatsApp Business & parcours de commande",
    desc: "Transformez WhatsApp en un canal de commande organisé et professionnel.",
    problem: "Les demandes arrivent dans des conversations différentes, sans les informations nécessaires pour les traiter rapidement.",
    benefits: ["Structurer les échanges", "Faciliter les prises de commande", "Réduire les répétitions inutiles", "Clarifier le parcours client"],
    items: ["Profil professionnel", "Catalogue", "Réponses rapides", "Liens de contact préremplis", "Organisation de la prise de commande", "API avancée uniquement après validation"],
    position: "Entreprises recevant déjà des demandes sur WhatsApp",
  },
  {
    id: "maintenance", icon: Wrench, title: "Maintenance & assistance",
    desc: "Gardez votre site à jour, sauvegardé et opérationnel dans un cadre défini.",
    problem: "Votre site vieillit, rencontre des erreurs ou vous manquez de temps et de repères pour le gérer correctement.",
    benefits: ["Entretenir son site", "Corriger les problèmes", "Améliorer son fonctionnement", "Obtenir une assistance adaptée"],
    items: ["Mises à jour", "Sauvegardes selon le plan", "Vérifications", "Petites corrections", "Support encadré contractuellement"],
    position: "Entreprises disposant déjà d'un site",
  },
];

export const extraServices: Service[] = [
  { id: "optim", icon: Gauge, title: "Optimisation de site", desc: "Audit technique, images, cache, configuration, scripts et recommandations.", problem: "", benefits: [], items: [], position: "", note: "Aucun score ni temps de chargement garanti." },
  { id: "video", icon: Clapperboard, title: "Contenus visuels & vidéos courtes", desc: "Montage, formats réseaux sociaux, sous-titres et appels à l'action, selon une production convenue.", problem: "", benefits: [], items: [], position: "", note: "Droits et révisions cadrés ; usage éventuel de l'IA signalé." },
  { id: "seo", icon: Search, title: "SEO de base & présence locale", desc: "Structure des pages, titres, descriptions, indexation et profil d'entreprise si éligible.", problem: "", benefits: [], items: [], position: "", note: "Aucun classement Google promis." },
  { id: "email", icon: Mail, title: "Email professionnel", desc: "Configuration du domaine et création de boîtes email via un prestataire.", problem: "", benefits: [], items: [], position: "", note: "Frais et renouvellements distincts." },
  { id: "auto", icon: Send, title: "Automatisation email / SMS", desc: "Communications automatisées avec des outils compatibles, une base adaptée et les consentements requis.", problem: "", benefits: [], items: [], position: "", note: "Outils et crédits tiers facturés séparément." },
  { id: "paiement", icon: CreditCard, title: "Intégration de paiement", desc: "Étude de compatibilité, configuration, tests et connexion au prestataire.", problem: "", benefits: [], items: [], position: "", note: "Compte marchand, API et éligibilité obligatoires." },
];

export const problems = [
  { number: "01", title: "Mes clients ne trouvent pas facilement mes produits.", explanation: "Les informations sont dispersées et chaque nouvelle demande vous oblige à tout renvoyer manuellement.", solution: "Site vitrine ou catalogue digital", serviceId: "boutique", photo: "products" },
  { number: "02", title: "Mes commandes WhatsApp sont désorganisées.", explanation: "Produit, quantité, livraison et coordonnées se perdent dans les conversations.", solution: "Parcours structuré et WhatsApp Business", serviceId: "whatsapp", photo: "whatsapp" },
  { number: "03", title: "Mon entreprise manque de visibilité et de crédibilité.", explanation: "Un prospect ne trouve pas assez d'éléments pour comprendre votre activité et vous faire confiance.", solution: "Présence web professionnelle", serviceId: "vitrine", photo: "portrait" },
  { number: "04", title: "Mon site est lent, difficile à gérer ou ne fonctionne plus correctement.", explanation: "Les mises à jour et les corrections deviennent une charge au lieu d'un outil au service de votre activité.", solution: "Maintenance et assistance", serviceId: "maintenance", photo: "maintenance" },
] as const;

export const offers = [
  { name: "Présence professionnelle", desc: "Être visible et joignable avec un site sérieux.", items: ["Site vitrine standard", "Présentation des services", "Contact et WhatsApp", "Mise en ligne"], target: "PME et prestataires" },
  { name: "Boutique prête à présenter", desc: "Présenter vos produits et recevoir des commandes.", items: ["Boutique ou catalogue", "Fiches produits limitées", "Commande et contact", "Formation"], target: "Commerçants" },
  { name: "Conversion & organisation", desc: "Fluidifier le parcours de vos clients jusqu'à la commande.", items: ["WhatsApp Business", "Parcours de commande", "Optimisations ciblées"], target: "Amélioration du parcours client", featured: true },
  { name: "Maintenance essentielle", desc: "Des outils maintenus, dans un cadre clair.", items: ["Sauvegardes", "Mises à jour", "Contrôles", "Quota de petites interventions"], target: "Accompagnement récurrent encadré" },
  { name: "Accompagnement croissance", desc: "Des actions mensuelles pour développer votre présence.", items: ["Contenus et campagnes convenus", "Analyse", "Actions mensuelles limitées"], target: "Après qualification du besoin" },
];

export const steps = [
  { n: "01", title: "Comprendre votre activité", desc: "Vos offres, vos clients, vos contraintes et le problème à résoudre." },
  { n: "02", title: "Identifier la solution adaptée", desc: "Un périmètre, des livrables, des délais et un devis écrit, sans complexité inutile." },
  { n: "03", title: "Concevoir et développer", desc: "La solution prend forme après validation du devis et réception des contenus nécessaires." },
  { n: "04", title: "Vérifier et livrer", desc: "Démonstration, ajustements prévus, validation finale et transfert des accès convenus." },
  { n: "05", title: "Accompagner selon vos besoins", desc: "Formation, maintenance ou assistance dans un cadre défini, jamais en support illimité." },
];

export const faqs = [
  { q: "Combien de temps faut-il pour réaliser un projet ?", a: "Le délai dépend du périmètre défini, des contenus que vous fournissez, des accès nécessaires et de la rapidité des validations. Il est précisé dans le devis une fois le besoin cadré." },
  { q: "Qui possède le nom de domaine et l'hébergement ?", a: "Les responsabilités, la propriété, les accès, les paiements et les renouvellements du domaine, de l'hébergement et des comptes sont précisés noir sur blanc dans le devis et le contrat. Les conditions de récupération des accès sont également prévues." },
  { q: "Comment fonctionne la maintenance ?", a: "Elle comprend les mises à jour, les sauvegardes selon le plan choisi, des vérifications régulières et un quota de petites interventions. Les horaires, délais de réponse et limites sont définis au contrat : il ne s'agit pas d'un support illimité." },
  { q: "Peut-on intégrer les paiements Mobile Money ?", a: "Cela dépend de votre pays, du prestataire, de la disponibilité des opérateurs, de l'ouverture d'un compte marchand et des API accessibles. Nous étudions la faisabilité avant toute proposition." },
  { q: "Les frais d'hébergement et de services tiers sont-ils inclus ?", a: "Non, sauf mention explicite dans le devis. Nom de domaine, hébergement, licences, SMS, passerelles de paiement et publicité sont des dépenses tierces distinctes." },
];

export const nav = [
  { href: "#services", label: "Solutions" },
  { href: "#realisations", label: "Démonstrations" },
  { href: "#offres", label: "Offres" },
  { href: "#methode", label: "Méthode" },
  { href: "#faq", label: "FAQ" },
];
