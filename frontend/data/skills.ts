import {
  siAndroid, siClaude, siCss, siDotnet, siGit, siGithub, siHostinger, siHtml5, siJavascript, siKotlin, siLaravel,
  siLeaflet, siMysql, siNextdotjs, siPhp, siPostgresql, siPostman, siPusher, siReact, siRedis, siRender, siSqlite,
  siSupabase, siTailwindcss, siTypescript, siVercel,
} from "simple-icons";

// Logos shown in a group's hover marquee. Simple Icons has no mark for C#, Java, PHPUnit, OpenAI or PayMongo,
// so those show their name only. Concepts (REST APIs, testing) have no logo and are left out.
export type SkillLogo = { name: string; path?: string };
const logo = (name: string, icon?: { path: string }): SkillLogo => ({ name, path: icon?.path });

// Source: docs/UPDATED PORTFOLIO.docx. Each group renders as one import line in skills.ts.
export const skills = {
  heading: "Technical Skills",
  groups: [
    { module: "languages", label: "Languages", items: ["JavaScript", "TypeScript", "PHP", "C#", "Java", "Kotlin", "HTML", "CSS"],
      logos: [
        logo("JavaScript", siJavascript), logo("TypeScript", siTypescript), logo("PHP", siPhp), logo("C#"),
        logo("Java"), logo("Kotlin", siKotlin), logo("HTML", siHtml5), logo("CSS", siCss),
      ],
    },
    {
      module: "frameworks-and-libraries",
      label: "Frameworks and libraries",
      items: ["React", "Next.js", "React Native", "Laravel", "Tailwind CSS", ".NET Windows Forms", "Leaflet"],
      logos: [
        logo("React", siReact), logo("Next.js", siNextdotjs), logo("React Native", siReact), logo("Laravel", siLaravel),
        logo("Tailwind CSS", siTailwindcss), logo(".NET", siDotnet), logo("Leaflet", siLeaflet),
      ],
    },
    {
      module: "backend-and-databases",
      label: "Backend and databases",
      items: [
        "REST APIs",
        "Laravel Echo",
        "Pusher",
        "Authentication and authorization",
        "MySQL",
        "PostgreSQL (Supabase)",
        "SQLite",
        "Redis",
      ],
      logos: [
        logo("Laravel Echo", siLaravel), logo("Pusher", siPusher), logo("MySQL", siMysql), logo("PostgreSQL", siPostgresql),
        logo("Supabase", siSupabase), logo("SQLite", siSqlite), logo("Redis", siRedis),
      ],
    },
    {
      module: "mobile-and-testing",
      label: "Mobile and testing",
      items: ["Android (Java, Kotlin)", "PHPUnit", "Unit and feature testing", "Postman"],
      logos: [logo("Android", siAndroid), logo("Kotlin", siKotlin), logo("PHPUnit"), logo("Postman", siPostman)],
    },
    {
      module: "tools",
      label: "Tools",
      items: ["Git", "GitHub", "Vercel", "Render", "Hostinger", "OpenAI Codex", "Claude", "PayMongo"],
      logos: [
        logo("Git", siGit), logo("GitHub", siGithub), logo("Vercel", siVercel), logo("Render", siRender),
        logo("Hostinger", siHostinger), logo("OpenAI Codex"), logo("Claude", siClaude), logo("PayMongo"),
      ],
    },
  ],
};
