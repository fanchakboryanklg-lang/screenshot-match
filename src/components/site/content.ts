import {
  Globe, ShoppingBag, MessageCircle, Wrench, Gauge, Clapperboard, Search, Mail, Send, CreditCard,
  type LucideIcon,
} from "lucide-react";

export type Service = { id: string; icon: LucideIcon; title: string; desc: string; items: string[]; position: string; note?: string };

export const coreServices: Service[] = [
  { id: "vitrine", icon: Globe, title: "Création de site vitrine", desc: "Un site clair et professionnel pour présenter votre activité et être contacté facilement.", items: ["Pages essentielles", "Design responsive", "Présentation des services", "Formulaire de contact", "Bouton WhatsApp", "Mise en ligne"], position: "Offre d'entrée pour PME et prestataires" },
  { id: "boutique", icon: ShoppingBag, title: "Création de boutique simple", desc: "Un catalogue en ligne pour présenter vos produits et recevoir des commandes.", items: ["Catalogue", "Fiches produits", "Panier ou commande selon la solution", "Pages légales de base à fournir et valider", "Prise de contact", "Formation à l'utilisation"], position: "Offre d'entrée pour commerçants" },
  { id: "whatsapp", icon: MessageCircle, title: "WhatsApp Business & parcours de commande", desc: "Transformez WhatsApp en un canal de commande organisé et professionnel.", items: ["Profil professionnel", "Catalogue", "Réponses rapides", "Liens de contact préremplis", "Organisation de la prise de commande", "API avancée uniquement après validation"], position: "Prestation complémentaire ou autonome" },
  { id: "maintenance", icon: Wrench, title: "Maintenance & assistance", desc: "Gardez votre site à jour, sauvegardé et opérationnel dans un cadre défini.", items: ["Mises à jour", "Sauvegardes selon le plan", "Vérifications", "Petites corrections", "Support encadré contractuellement"], position: "Accompagnement récurrent" },
];

export const extraServices: Service[] = [
  { id: "optim", icon: Gauge, title: "Optimisation de site", desc: "Audit technique, images, cache, configuration, scripts et recommandations.", items: [], position: "", note: "Aucun score ni temps de chargement garanti." },
  { id: "video", icon: Clapperboard, title: "Contenus visuels & vidéos courtes", desc: "Montage, formats réseaux sociaux, sous-titres et appels à l'action, selon une production convenue.", items: [], position: "", note: "Droits et révisions cadrés ; usage éventuel de l'IA signalé." },
  { id: "seo", icon: Search, title: "SEO de base & présence locale", desc: "Structure des pages, titres, descriptions, indexation et profil d'entreprise si éligible.", items: [], position: "", note: "Aucun classement Google promis." },
  { id: "email", icon: Mail, title: "Email professionnel", desc: "Configuration du domaine et création de boîtes email via un prestataire.", items: [], position: "", note: "Frais et renouvellements distincts." },
  { id: "auto", icon: Send, title: "Automatisation email / SMS", desc: "Communications automatisées avec des outils compatibles, une base adaptée et les consentements requis.", items: [], position: "", note: "Outils et crédits tiers facturés séparément." },
  { id: "paiement", icon: CreditCard, title: "Intégration de paiement", desc: "Étude de compatibilité, configuration, tests et connexion au prestataire.", items: [], position: "", note: "Compte marchand, API et éligibilité obligatoires." },
];

export const offers = [
  { name: "Présence professionnelle", desc: "Être visible et joignable avec un site sérieux.", items: ["Site vitrine standard", "Présentation des services", "Contact et WhatsApp", "Mise en ligne"], target: "PME et prestataires" },
  { name: "Boutique prête à présenter", desc: "Présenter vos produits et recevoir des commandes.", items: ["Boutique ou catalogue", "Fiches produits limitées", "Commande et contact", "Formation"], target: "Commerçants" },
  { name: "Conversion & organisation", desc: "Fluidifier le parcours de vos clients jusqu'à la commande.", items: ["WhatsApp Business", "Parcours de commande", "Optimisations ciblées"], target: "Amélioration du parcours client", featured: true },
  { name: "Maintenance essentielle", desc: "Des outils maintenus, dans un cadre clair.", items: ["Sauvegardes", "Mises à jour", "Contrôles", "Quota de petites interventions"], target: "Accompagnement récurrent encadré" },
  { name: "Accompagnement croissance", desc: "Des actions mensuelles pour développer votre présence.", items: ["Contenus et campagnes convenus", "Analyse", "Actions mensuelles limitées"], target: "Après qualification du besoin" },
];

export const steps = [
  { n: "01", title: "Cadrage et devis", desc: "Analyse du besoin, définition du périmètre, pages, produits, révisions, délais et exclusions." },
  { n: "02", title: "Validation et démarrage", desc: "Démarrage après validation du devis, acompte convenu et réception des contenus et accès nécessaires." },
  { n: "03", title: "Développement et démonstration", desc: "Création, présentation du travail et ajustements prévus dans le périmètre contractuel." },
  { n: "04", title: "Livraison et mise en production", desc: "Validation finale, règlement du solde selon contrat, transfert des accès et mise en production." },
];

export const faqs = [
  { q: "Combien de temps faut-il pour réaliser un projet ?", a: "Le délai dépend du périmètre défini, des contenus que vous fournissez, des accès nécessaires et de la rapidité des validations. Il est précisé dans le devis une fois le besoin cadré." },
  { q: "Qui possède le nom de domaine et l'hébergement ?", a: "Les responsabilités, la propriété, les accès, les paiements et les renouvellements du domaine, de l'hébergement et des comptes sont précisés noir sur blanc dans le devis et le contrat. Les conditions de récupération des accès sont également prévues." },
  { q: "Comment fonctionne la maintenance ?", a: "Elle comprend les mises à jour, les sauvegardes selon le plan choisi, des vérifications régulières et un quota de petites interventions. Les horaires, délais de réponse et limites sont définis au contrat : il ne s'agit pas d'un support illimité." },
  { q: "Peut-on intégrer les paiements Mobile Money ?", a: "Cela dépend de votre pays, du prestataire, de la disponibilité des opérateurs, de l'ouverture d'un compte marchand et des API accessibles. Nous étudions la faisabilité avant toute proposition." },
  { q: "Les frais d'hébergement et de services tiers sont-ils inclus ?", a: "Non, sauf mention explicite dans le devis. Nom de domaine, hébergement, licences, SMS, passerelles de paiement et publicité sont des dépenses tierces distinctes." },
];

export const nav = [
  { href: "#accueil", label: "Accueil" },
  { href: "#services", label: "Services" },
  { href: "#offres", label: "Offres" },
  { href: "#methode", label: "Méthode" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];
