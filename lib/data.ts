export type Program = {
  id: string;
  title: string;
  domain:
    | "Informatique & Technologies"
    | "Marketing & Digital"
    | "Banque & Finance"
    | "Gestion & Management"
    | "Commerce & Logistique";
  level: "Bachelor (Bac +3)" | "Master / MBA (Bac +5)";
  duration: string;
  description: string;
  outcomes: string[];
};

export const programs: Program[] = [
  {
    id: "informatique-reseau",
    title: "Informatique & Réseau",
    domain: "Informatique & Technologies",
    level: "Bachelor (Bac +3)",
    duration: "3 ans",
    description: "Développement, réseaux, systèmes et bases solides pour évoluer vers la cybersécurité et l’ingénierie IT.",
    outcomes: ["Technicien Réseau", "Développeur Junior", "Support IT", "Administrateur Systèmes Junior"]
  },
  {
    id: "admin-si",
    title: "Administrateur des Systèmes d’Information",
    domain: "Informatique & Technologies",
    level: "Bachelor (Bac +3)",
    duration: "3 ans",
    description: "Administration systèmes, infrastructures, services numériques et bonnes pratiques de sécurité.",
    outcomes: ["Administrateur SI", "Administrateur Systèmes", "Technicien Réseau", "Support N2/N3"]
  },
  {
    id: "ia-big-data",
    title: "Intelligence Artificielle & Big Data",
    domain: "Informatique & Technologies",
    level: "Master / MBA (Bac +5)",
    duration: "2 ans",
    description: "Concevez des systèmes de décision, pipelines data et produits IA orientés business.",
    outcomes: ["Data Scientist", "ML Engineer", "Consultant IA"]
  },
  {
    id: "ia-blockchain",
    title: "Intelligence Artificielle & Blockchain",
    domain: "Informatique & Technologies",
    level: "Master / MBA (Bac +5)",
    duration: "2 ans",
    description: "IA appliquée, data et technologies blockchain pour des solutions fiables, traçables et sécurisées.",
    outcomes: ["Ingénieur IA", "Data Analyst", "Développeur Blockchain", "Consultant Transformation Digitale"]
  },
  {
    id: "digital-marketing",
    title: "Marketing Digital & Social Media",
    domain: "Marketing & Digital",
    level: "Bachelor (Bac +3)",
    duration: "3 ans",
    description: "Construisez des stratégies d’acquisition, branding et performance sur les plateformes digitales.",
    outcomes: ["Traffic Manager", "Social Media Manager", "Brand Specialist"]
  },
  {
    id: "finance-digital",
    title: "Banque, Finance & Digital",
    domain: "Banque & Finance",
    level: "Master / MBA (Bac +5)",
    duration: "2 ans",
    description: "Alliez finance, innovation digitale et management de la transformation.",
    outcomes: ["Analyste Financier", "Consultant Fintech", "Chargé de Clientèle", "Risk Analyst"]
  },
  {
    id: "grh-digital",
    title: "Gestion des Ressources Humaines & Digital",
    domain: "Gestion & Management",
    level: "Bachelor (Bac +3)",
    duration: "3 ans",
    description: "RH moderne, outils digitaux, organisation et pilotage des talents dans une logique de performance.",
    outcomes: ["Assistant RH", "Chargé de Recrutement", "Gestionnaire Paie Junior", "People Ops Junior"]
  },
  {
    id: "management-projets",
    title: "Management des Projets",
    domain: "Gestion & Management",
    level: "Master / MBA (Bac +5)",
    duration: "2 ans",
    description: "Méthodes, planification, leadership et suivi de projets (digital, business, transformation).",
    outcomes: ["Chef de Projet", "PMO", "Business Analyst", "Consultant Organisation"]
  },
  {
    id: "controle-gestion",
    title: "Pilotage et Contrôle de Gestion",
    domain: "Gestion & Management",
    level: "Master / MBA (Bac +5)",
    duration: "2 ans",
    description: "Pilotage de la performance, budgets, tableaux de bord et aide à la décision.",
    outcomes: ["Contrôleur de Gestion", "Analyste Performance", "Auditeur Junior", "Assistant DAF"]
  },
  {
    id: "achat-logistique",
    title: "Achat & Logistique",
    domain: "Commerce & Logistique",
    level: "Bachelor (Bac +3)",
    duration: "3 ans",
    description: "Supply chain, achats, approvisionnements et logistique pour optimiser coûts, délais et qualité.",
    outcomes: ["Assistant Logistique", "Approvisionneur", "Assistant Achats", "Agent Supply Chain"]
  }
];

export const stats = [
  { label: "Etudiants", value: 1200, suffix: "+" },
  { label: "Entreprises partenaires", value: 180, suffix: "+" },
  { label: "Formations professionnalisantes", value: 24, suffix: "" },
  { label: "Taux d’employabilité", value: 92, suffix: "%" }
];

export const testimonials = [
  {
    name: "Ariane K.",
    role: "Master Digital Product",
    quote: "La pédagogie projet et l’accompagnement carrière m’ont permis de décrocher un stage en entreprise internationale.",
    image: "/images/student-2.jpg"
  },
  {
    name: "Michel E.",
    role: "Bachelor Informatique",
    quote: "Les labs tech et masterclass m’ont donné un vrai avantage technique dès la première année.",
    image: "/images/student-1.jpg"
  },
  {
    name: "Nadia S.",
    role: "Bachelor Marketing",
    quote: "Le programme est très concret, orienté résultats et connecté au marché africain et global.",
    image: "/images/student-3.jpg"
  }
];

export const galleryImages = [
  "/images/campus-1.jpg",
  "/images/campus-2.jpg",
  "/images/campus-3.jpg",
  "/images/campus-4.jpg",
  "/images/campus-5.jpg",
  "/images/campus-6.jpg",
  "/images/campus-7.jpg",
  "/images/campus-8.jpg",
  "/images/campus-9.jpg",
  "/images/campus-10.jpg",
  "/images/campus-11.jpg",
  "/images/campus-12.jpg"
];

export const blogPosts = [
  {
    slug: "ia-pedagogie-projet",
    title: "Comment l’IA transforme la pédagogie projet",
    excerpt: "Nouveaux outils, nouvelles compétences, nouvelles opportunités internationales.",
    date: "2026-01-14"
  },
  {
    slug: "alternance-et-employabilite",
    title: "Alternance, stages et employabilité: notre modèle",
    excerpt: "Une immersion progressive pour une insertion professionnelle rapide.",
    date: "2026-01-22"
  },
  {
    slug: "masterclass-growth",
    title: "Masterclass Growth Marketing: retour d’expérience",
    excerpt: "Stratégies de croissance data-driven appliquées sur des cas réels.",
    date: "2026-02-02"
  }
];

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/formations", label: "Formations" },
  { href: "/admission", label: "Admission" },
  { href: "/a-propos", label: "A propos" },
  { href: "/contact", label: "Contact" },
  { href: "/blog", label: "Blog" }
];
