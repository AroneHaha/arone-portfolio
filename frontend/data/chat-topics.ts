import { projectId, projects } from "./projects";
import { skills } from "./skills";
import { education } from "./education";
import { contact } from "./site";

// Topic chips in the chat panel (ChatPanel.tsx). Each answers from the site's own data, so they work without a
// chatbot behind the panel. The assistant speaks about Arone in the third person.
export type ChatTopic = {
  label: string;
  paragraphs: string[];
  // label: an optional bold heading on its own line above the item (skill group, contact channel).
  list?: { label?: string; text: string; href?: string }[];
  // Ends the answer with the "Send him a message" link to the contact section.
  contactLink?: boolean;
};

const capitalize = (s: string) => s[0].toUpperCase() + s.slice(1);

export const chatTopics: ChatTopic[] = [
  {
    label: "Projects",
    paragraphs: ["These are the projects Arone built as a full-stack developer:"],
    // Card titles are long; the part before the colon is the project's name.
    list: projects.map((p) => ({ text: `${p.name.split(":")[0]} (${p.label.toLowerCase()})`, href: `/#${projectId(p)}` })),
  },
  {
    label: "Skills",
    paragraphs: ["Here's what Arone works with:"],
    list: skills.groups.map((g) => ({ label: g.label, text: g.items.join(", ") })),
  },
  {
    label: "Education",
    paragraphs: [
      `Arone is taking a ${education.degree} at ${education.school} (${education.years}).`,
      "His certifications:",
    ],
    list: education.certifications.map((c) => ({ text: `${c.title} (${c.issuer})` })),
  },
  {
    label: "Availability",
    paragraphs: [
      "Arone is usually available from 10 AM Philippine time (UTC+8) onward. Some hours he's in class, but he'll reply as soon as he can.",
    ],
  },
  {
    label: "Services",
    paragraphs: ["Arone can help with:"],
    list: [
      { text: "Web and Android app development" },
      { text: "Codebase cleanup and refactoring" },
      { text: "Revisions to existing projects" },
      { text: "Entity-relationship diagrams (ERDs) for database planning" },
      { text: "Consultation on school projects and capstones" },
    ],
    contactLink: true,
  },
  {
    label: "Internship",
    paragraphs: [
      "Arone is looking for an internship starting January 2027 (exact start date to be confirmed), preferably remote.",
      "Roles he's open to:",
    ],
    list: [
      { text: "Web developer" },
      { text: "Software developer" },
      { text: "Frontend developer" },
      { text: "Backend developer" },
    ],
    contactLink: true,
  },
  {
    label: "Contact",
    paragraphs: ["You can reach Arone here:"],
    // Rows without a link yet ("coming soon") are left out.
    list: contact.rows
      .filter((r) => r.href)
      .map((r) => ({ label: capitalize(r.key), text: r.value, href: r.href ?? undefined })),
    contactLink: true,
  },
];
