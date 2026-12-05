import {
  Globe, ShoppingBag, MessageCircle, Wrench, Gauge, Clapperboard, Search, Mail, Send, CreditCard, Palette,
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

export type Situation = {
  label: string;
  question: string;
  explanation: string;
  before: string[];
  after: string[];
  serviceId: string;
  benefit: string;
  cta: string;
  photo: "products" | "boutique" | "portrait" | "whatsapp" | "studio";
};

export const situations: Situation[] = [
  {
    label: "Demandes répétitives",
    question: "Vos clients vous demandent constamment les mêmes informations ?",
    explanation: "Prix, disponibilité, adresse, horaires : quand ces réponses ne sont réunies nulle part, chaque échange recommence depuis le début.",
    before: ["C'est combien ?", "Vous êtes où exactement ?", "C'est encore disponible ?", "Vous livrez ?"],
    after: ["Fiches produits avec les informations clés", "Adresse, horaires et livraison visibles", "Un bouton pour commander directement"],
    serviceId: "boutique", benefit: "Vos clients trouvent l'essentiel avant même de vous écrire.", cta: "Structurer mon catalogue", photo: "products",
  },
  {
    label: "Offres peu lisibles",
    question: "Vos offres sont-elles faciles à consulter et à comprendre ?",
    explanation: "Quand les offres se découvrent au fil des publications, le prospect doit reconstituer seul ce que vous proposez.",
    before: ["Photos publiées au fil des semaines", "Détails donnés au cas par cas", "Services expliqués en message vocal"],
    after: ["Offres présentées par catégorie", "Détails et conditions au même endroit", "Demande de devis en un geste"],
    serviceId: "vitrine", benefit: "Votre proposition devient lisible en quelques secondes.", cta: "Clarifier mes offres", photo: "boutique",
  },
  {
    label: "Image en décalage",
    question: "Votre présence digitale reflète-t-elle réellement la qualité de votre entreprise ?",
    explanation: "La qualité de votre travail est réelle. Encore faut-il qu'un prospect qui vous découvre en ligne puisse la percevoir.",
    before: ["Page réseau social peu à jour", "Visuels différents selon les supports", "Aucune adresse web à partager"],
    after: ["Un site à votre nom, cohérent et soigné", "Savoir-faire et réalisations mis en valeur", "Une adresse à partager en confiance"],
    serviceId: "vitrine", benefit: "Une première impression fidèle à la qualité de votre entreprise.", cta: "Professionnaliser mon image", photo: "portrait",
  },
  {
    label: "Passage à l'action",
    question: "Vos prospects savent-ils facilement comment passer à l'action ?",
    explanation: "Un visiteur intéressé hésite quand il ne sait pas s'il doit appeler, écrire ou se déplacer, ni quelles informations donner.",
    before: ["Plusieurs numéros en circulation", "Messages sans produit ni quantité", "Relances pour compléter chaque demande"],
    after: ["Un bouton WhatsApp clair et visible", "Message prérempli avec le produit choisi", "Réponses rapides aux questions fréquentes"],
    serviceId: "whatsapp", benefit: "Des demandes plus complètes, plus simples à traiter.", cta: "Simplifier mes demandes clients", photo: "whatsapp",
  },
  {
    label: "Outils pesants",
    question: "Vos outils digitaux vous simplifient-ils vraiment le quotidien ?",
    explanation: "Erreurs affichées, extensions jamais mises à jour, accès oubliés : un outil mal entretenu devient une source de stress plutôt qu'un appui.",
    before: ["Mises à jour repoussées", "Aucune sauvegarde récente", "Accès dispersés ou perdus"],
    after: ["Mises à jour et vérifications planifiées", "Sauvegardes selon le plan choisi", "Accès documentés et clarifiés"],
    serviceId: "maintenance", benefit: "Des outils entretenus, dans un cadre défini.", cta: "Fiabiliser mes outils", photo: "studio",
  },
];

export const domains: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Globe, title: "Sites vitrines professionnels", desc: "Présenter votre activité et être contacté facilement." },
  { icon: ShoppingBag, title: "Boutiques e-commerce simples", desc: "Un catalogue clair pour présenter et vendre vos produits." },
  { icon: MessageCircle, title: "Parcours de commande WhatsApp", desc: "Des demandes complètes, des échanges mieux organisés." },
  { icon: Palette, title: "Identité visuelle et branding", desc: "Une image cohérente sur tous vos supports." },
  { icon: Clapperboard, title: "Création de contenus visuels", desc: "Visuels et vidéos courtes pour vos réseaux." },
  { icon: Gauge, title: "Optimisation et refonte de sites", desc: "Un site existant plus rapide, plus clair, plus actuel." },
  { icon: Search, title: "SEO et visibilité locale", desc: "Être trouvé plus facilement par les clients proches." },
  { icon: CreditCard, title: "Solutions de paiement et intégrations", desc: "Étudiées selon le prestataire et la compatibilité." },
  { icon: Send, title: "Automatisation et communication digitale", desc: "Emails, SMS et messages automatisés, avec consentement." },
  { icon: Wrench, title: "Maintenance et solutions sur mesure", desc: "Suivi technique, accompagnement et besoins spécifiques." },
];

export const audiences = ["Commerçants", "Restaurants", "Prestataires de services", "Entrepreneurs", "PME", "Marques"];

export const serviceCta: Record<string, string> = {
  vitrine: "Professionnaliser mon image",
  boutique: "Structurer mon catalogue",
  whatsapp: "Simplifier mes demandes clients",
  maintenance: "Entretenir mon site",
};

export const offers = [
  { name: "Présence professionnelle", desc: "Être visible et joignable avec un site sérieux.", benefits: "Une image crédible et un point de contact clair pour vos prospects.", items: ["Site vitrine standard", "Présentation des services", "Contact et WhatsApp", "Mise en ligne"], target: "PME, prestataires et entrepreneurs" },
  { name: "Boutique prête à présenter", desc: "Présenter vos produits et recevoir des commandes.", benefits: "Des produits consultables à tout moment, des commandes mieux renseignées.", items: ["Boutique ou catalogue", "Fiches produits limitées", "Commande et contact", "Formation"], target: "Commerçants et vendeurs de produits" },
  { name: "Conversion & organisation", desc: "Fluidifier le parcours de vos clients jusqu'à la commande.", benefits: "Moins d'allers-retours, des demandes plus simples à traiter.", items: ["WhatsApp Business", "Parcours de commande", "Optimisations ciblées"], target: "Entreprises recevant déjà des demandes", featured: true },
  { name: "Maintenance essentielle", desc: "Des outils maintenus, dans un cadre clair.", benefits: "Un site entretenu, sauvegardé et suivi sans y penser au quotidien.", items: ["Sauvegardes", "Mises à jour", "Contrôles", "Quota de petites interventions"], target: "Entreprises disposant déjà d'un site" },
  { name: "Accompagnement croissance", desc: "Des actions mensuelles pour développer votre présence.", benefits: "Une présence qui évolue avec régularité, sur des actions convenues.", items: ["Contenus et campagnes convenus", "Analyse", "Actions mensuelles limitées"], target: "Après qualification du besoin" },
];

export const steps = [
  { n: "01", title: "Cadrage et devis", desc: "Définition du périmètre, des livrables, des pages ou produits, des délais, des révisions et des exclusions." },
  { n: "02", title: "Validation et démarrage", desc: "Le projet démarre après validation du devis, versement de l'acompte convenu et réception des accès et contenus." },
  { n: "03", title: "Développement et démonstration", desc: "Réalisation, présentation de l'avancement et ajustements prévus dans le périmètre." },
  { n: "04", title: "Livraison et mise en production", desc: "Validation finale, solde selon le contrat, transfert des accès et mise en ligne." },
];

export const transparency = [
  { title: "Propriété du domaine", text: "Le titulaire du nom de domaine est défini par écrit." },
  { title: "Hébergement", text: "Prestataire, compte et responsable des paiements précisés." },
  { title: "Comptes", text: "Les comptes ouverts pour votre activité sont à votre nom ou documentés." },
  { title: "Données", text: "Vos contenus et données restent les vôtres." },
  { title: "Accès", text: "Identifiants transmis et documentés à la livraison." },
  { title: "Renouvellements", text: "Échéances et frais tiers annoncés, jamais implicites." },
  { title: "Restitution & export", text: "Les conditions de récupération des accès et des fichiers sont prévues." },
];

export const faqs = [
  { q: "Quels sont les délais de réalisation ?", a: "Le délai dépend du périmètre défini, des contenus que vous fournissez, des accès nécessaires et de la rapidité des validations. Il est précisé dans le devis une fois le besoin cadré." },
  { q: "Qui possède le domaine et l'hébergement ?", a: "Les responsabilités, la propriété, les accès, les paiements et les renouvellements du domaine, de l'hébergement et des comptes sont précisés noir sur blanc dans le devis et le contrat. Les conditions de récupération des accès sont également prévues." },
  { q: "Comment fonctionne la maintenance ?", a: "Elle comprend les mises à jour, les sauvegardes selon le plan choisi, des vérifications régulières et un quota de petites interventions. Les horaires, délais de réponse et limites sont définis au contrat : il ne s'agit pas d'un support illimité." },
  { q: "Peut-on intégrer Mobile Money ?", a: "Cela dépend de votre pays, du prestataire, de la disponibilité des opérateurs, de l'ouverture d'un compte marchand et des API accessibles. Nous étudions la faisabilité avant toute proposition." },
  { q: "Les frais tiers sont-ils inclus ?", a: "Non, sauf mention explicite dans le devis. Nom de domaine, hébergement, licences, SMS, passerelles de paiement et publicité sont des dépenses tierces distinctes." },
];

export const nav = [
  { href: "#problemes", label: "Situations" },
  { href: "#services", label: "Solutions" },
  { href: "#realisations", label: "Démonstrations" },
  { href: "#offres", label: "Offres" },
  { href: "#methode", label: "Méthode" },
  { href: "#faq", label: "FAQ" },
];
