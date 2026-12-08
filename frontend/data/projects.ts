import type { StaticImageData } from "next/image";
import chatcoShot from "@/assets/E-Chatco UI/echatco-landing-hero.png";
import icpepShot from "@/assets/ICPEP UI/icpep-landing-hero.png";
import havanaShot from "@/assets/Havana UI/home-hero.png";
import batodaShot from "@/assets/BATODA UI/01-dashboard.png";

// Each key needs a matching --lang-<key> token in styles/tokens.css.
export const languages = {
  nextjs: "Next.js",
  laravel: "Laravel",
  supabase: "Supabase",
  mysql: "MySQL",
  csharp: "C#",
  sqlserver: "SQL Server",
} as const;

export type Language = keyof typeof languages;

export type Project = {
  name: string;
  // Explorer file name: kebab-case + an extension for the main stack.
  file: string;
  label: string;
  // What I did on the project, shown on the card under its name.
  role: string;
  description: string;
  tech: Language[];
  updated: string;
  demo: string | null;
  repo: string | null;
  image: StaticImageData;
  imageAlt: string;
};

// Anchor id of a project's card, shared by the explorer link and the card.
export const projectId = (p: Project) => `project-${p.file.split(".")[0]}`;

// Priority order: best project first.
export const projects: Project[] = [
  {
    file: "e-chatco.tsx",
    name: "E-CHATCO: An Integrated Smart-Hailing and Fleet Management Platform for Modernized Philippine Jeepney",
    label: "Capstone",
    role: "Full-stack developer",
    description:
      "Track your jeepney live on a map, pay the fare by QR or GCash, and share your trip with family or report a lost item.",
    tech: ["nextjs", "laravel", "mysql"],
    updated: "Dec 2026",
    demo: "https://www.chatco.online/",
    repo: "https://github.com/AroneHaha/chatco",
    image: chatcoShot,
    imageAlt:
      "CHATCO landing page: the headline \"Know where your jeep is. Pay cashless.\" over a photo of parked white jeepneys.",
  },
  {
    file: "icpep-se-portal.tsx",
    name: "ICpEP.SE Portal: Online Membership Registration, Event Check-In, and Dues Tracking for BulSU Meneses",
    label: "Client project",
    role: "Full-stack developer",
    description:
      "Online sign-up that replaced paper forms for a student chapter, plus an admin panel for payments, events and QR check-in.",
    tech: ["nextjs", "laravel", "supabase"],
    updated: "Sep 2026",
    demo: "https://icpep-mc.vercel.app/",
    repo: null,
    image: icpepShot,
    imageAlt:
      "ICpEP.SE landing page: a dark hero with a red wireframe globe and the heading \"ICPEP BulSU Meneses Campus\".",
  },
  {
    file: "havana.tsx",
    name: "Havana: A B2C E-Commerce Platform for Online Flower Ordering and Stock Management",
    label: "Client project",
    role: "Full-stack developer",
    description:
      "Online flower shop for web and Android: browse, add to cart and check out, while the owner keeps stock and orders up to date.",
    tech: ["nextjs", "laravel", "supabase"],
    updated: "Jun 2026",
    demo: "https://havana-brown.vercel.app/",
    repo: "https://github.com/AroneHaha/havana-proj",
    image: havanaShot,
    imageAlt:
      "Havana Flowers home page: the heading \"Luxury Floral Artistry\" in gold over a close-up of roses and berries.",
  },
  {
    file: "batoda.cs",
    name: "BATODA: A Desktop-Based Membership and Finance Management System for Bambang IUFBBTODA",
    label: "Client project",
    role: "Full-stack developer",
    description:
      "Desktop app that digitizes a tricycle drivers' association: member records, dues, expenses and financial reports.",
    tech: ["csharp", "sqlserver"],
    updated: "Apr 2026",
    demo: null,
    repo: null,
    image: batodaShot,
    imageAlt:
      "BATODA management system dashboard: member count, today's tax collected, a system log table and quick actions.",
  },
];
