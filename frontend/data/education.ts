// Source: docs/UPDATED PORTFOLIO.docx. Certification names are split into issuer + title for the ledger.
// href: the public certificate or badge page; rows without one are not links yet.
export const education = {
  heading: "Education",
  degree: "BS Information Technology",
  school: "STI College Balagtas, Bulacan",
  years: "2023 to present",
  courseworkLabel: "Coursework",
  coursework: [
    "Data structures and algorithms",
    "Object-oriented programming",
    "Systems integration and architecture",
    "Database systems",
    "Web and mobile development",
    "Information assurance and security",
  ],
  certificationsHeading: "Certifications",
  certifications: <{ issuer: string; title: string; href?: string }[]>[
    { issuer: "Oracle", title: "Java Fundamentals" },
    { issuer: "AWS", title: "Introduction to Amazon Virtual Private Cloud (VPC)" },
    {
      issuer: "AWS Academy",
      title: "Cloud Foundations",
      href: "https://www.credly.com/badges/65087e5d-92d4-4320-82c9-9054288dc03d",
    },
    {
      issuer: "HackerRank",
      title: "REST API (Intermediate)",
      href: "https://www.hackerrank.com/certificates/3c8a17d3ed56",
    },
    {
      issuer: "HackerRank",
      title: "SQL (Advanced)",
      href: "https://www.hackerrank.com/certificates/9957ba6be803",
    },
    {
      issuer: "TestDome",
      title: "Laravel",
      href: "https://www.testdome.com/certificates/b94604acb85c458b8e0b74655abc2a76",
    },
    {
      issuer: "TestDome",
      title: "Database Administration",
      href: "https://www.testdome.com/certificates/ae7187f0b36d4b81a56967f9b0a0e523",
    },
  ],
  languagesHeading: "Languages",
  languages: "Filipino and English",
};
