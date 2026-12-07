export const site = {
  name: "Mark Arone M. Dela Cruz",
  // Title bar text.
  folder: "Mark-Arone-Dela-Cruz | markaronedc@gmail.com",
  // Explorer's root folder name (kebab-case, like a real project folder).
  rootFolder: "dela-cruz-portfolio",
  title: "Mark Arone M. Dela Cruz · Portfolio",
  description:
    "BSIT student building full-stack web apps with Next.js and Laravel: jeepney tracking, membership sites and online stores.",
  intro:
    "I'm a BSIT student at STI College Balagtas who builds full-stack web apps with Next.js and Laravel. Let's sketch it together, and I'll build it until it works the way you pictured.",
  // Remove when it stops being true (CLAUDE.md 6.1).
  availability: "Open to internship opportunities starting January 2027",
  // Set to a file in /public (e.g. "/resume.pdf") to show the "Download resume" button.
  resume: "/resume.pdf" as string | null,
  contributionsCaption: "Contributions in 2026",
};

export const sections = [
  { id: "readme", file: "README.md", label: "README", icon: "file" },
  { id: "about", file: "about.md", label: "About", icon: "user" },
  { id: "education", file: "education.md", label: "Education", icon: "cap" },
  { id: "skills", file: "skills.ts", label: "Skills", icon: "code" },
  { id: "repos", file: "projects.json", label: "Projects", icon: "repo" },
  { id: "terminal", file: "contact.sh", label: "Contact", icon: "terminal" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

// Explorer only: these sections sit inside collapsible folders; the rest stay at the root.
// withProjects lists one file per project (data/projects.ts) instead of the section's own file;
// the folder row then carries the current-section highlight.
export const explorerFolders: { name: string; ids: readonly SectionId[]; withProjects?: boolean }[] = [
  { name: "readme", ids: ["readme", "about", "education", "skills"] },
  { name: "projects", ids: ["repos"], withProjects: true },
];

// Chat side panel (ChatPanel.tsx). Window only for now: sending is disabled until a chatbot is connected.
export const chatbot = {
  open: "Talk to Chatbot",
  heading: "Ask about Arone",
  close: "Close chat",
  greeting: "Hi, I'm Arone's portfolio assistant. Soon you'll be able to ask me about his projects, skills and availability.",
  notReady: "I'm still being set up, so I can't reply to typed messages yet. Tap a topic below, or reach Arone directly:",
  reply: "I'm not connected yet, so I can't answer that. You can reach Arone directly:",
  contactLink: "Send him a message",
  placeholder: "Pick a topic above for now",
  topicsLabel: "Suggested topics",
};

// One-time guide cursor after the page loads (GuideCursor.tsx): it points at each target in order.
// target: a folder name from explorerFolders or a root section id (data-guide on the explorer row).
export const guideTour = [
  { target: "readme", text: "Click to know more about me" },
  { target: "projects", text: "These are my projects, most built for clients" },
  { target: "terminal", text: "Any inquiries? Let's connect!" },
  { target: "chatbot", text: "Have a question? Ask the chatbot here" },
];

export const contact = {
  command: "npm run contact",
  message: "Say hello. I usually reply within a day.",
  // href: null renders the value as plain text (no dead links).
  rows: [
    { key: "email", value: "markaronedc@gmail.com", href: "mailto:markaronedc@gmail.com" },
    { key: "github", value: "github.com/AroneHaha", href: "https://github.com/AroneHaha" },
    { key: "facebook", value: "facebook.com/aroneswsw", href: "https://www.facebook.com/aroneswsw" },
    { key: "linkedin", value: "coming soon", href: null },
  ],
};

// Messages are sent through Web3Forms. Until NEXT_PUBLIC_WEB3FORMS_KEY is set, Send explains the form
// isn't connected and points to the email address instead (see data/README.md).
export const messageForm = {
  sectionHeading: "Contact me",
  prompt: "Have an inquiry or a project in mind? Let's talk and discuss it.",
  open: "Send me a message",
  heading: "Send me a message",
  toLabel: "To:",
  intro: "I usually reply within a day.",
  subject: "New message from your portfolio",
  submit: "Send message",
  sending: "Sending…",
  fields: {
    name: { label: "Name", missing: "Enter your name." },
    email: {
      label: "Email",
      missing: "Enter your email so I can reply.",
      invalid: "Enter an email address like you@gmail.com.",
    },
    message: { label: "Message", missing: "Write a message before sending." },
  },
  sent: "Thanks, your message is on its way. I'll reply within a day.",
  failed: "Your message didn't send. Try again, or email me at",
  notConnected: "This form isn't connected yet. Email me instead at",
  email: "markaronedc@gmail.com",
};

export const loader = {
  label: "Opening workspace",
  done: "Ready",
};

