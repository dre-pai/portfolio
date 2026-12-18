export const EMAIL = "dre.afsh@gmail.com";

export const GIVEN_NAME = "Andre Paiman";
export const FAMILY_NAME = "Afsharnive";
export const NAME = `${GIVEN_NAME} ${FAMILY_NAME}`;

export const NAME_PRONUNCIATION = "ahn\u2011DRAY · PAY\u2011mahn · af\u2011SHAR\u2011neev";

export const NAME_SPOKEN = "ahn dray, pay mahn, af shar neev";

export const NAV = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof NAV)[number]["id"];

export type WorkItem = {
  meta: string;
  title: string;
  description: string;
  tags: readonly string[];
};

export const work: readonly WorkItem[] = [
  {
    meta: "Emergence AI · 2025 to 2026",
    title: "CRAFT, an agent platform for data pipelines",
    description:
      "Frontend for an enterprise platform that turns natural-language requests into automated data pipelines. I integrated LLM APIs to power a streaming chat interface and a live progress feed for long-running tasks, giving users real-time visibility and noticeably improving perceived responsiveness.",
    tags: ["React", "TypeScript", "Vite", "Tailwind", "LLM streaming"],
  },
  {
    meta: "Emergence AI · 2025 to 2026",
    title: "Agent workflows for semiconductor teams",
    description:
      "Purpose-built agent workflows and an AI chat portal that help semiconductor engineers analyze their data, shipped at a frontier AI research lab building verified control layers for autonomous agents.",
    tags: ["React", "TypeScript", "Agent UX", "Real-time UI"],
  },
  {
    meta: "Merlyn Mind · 2021 to 2025",
    title: "Symphony Classroom portals and voice extension",
    description:
      "Built the Teacher Portal and Admin Portal for an AI voice assistant that lets K-12 teachers run lessons and classroom devices hands-free, plus a Chrome extension that turns voice commands into browser actions like navigation, tab control and content lookup.",
    tags: ["React", "TypeScript", "Chrome extension", "Python", "GCP"],
  },
  {
    meta: "Pepperdine University · 2016 to 2021",
    title: "Award-winning admissions platform",
    description:
      "Built a custom admissions application from scratch, including a committee voting portal and a decision-letter and applicant communication tool, that streamlined admissions across Pepperdine's business programs. Presented at a higher education conference and won an award for innovation in 2019.",
    tags: ["JavaScript", "Node.js", "Workflow automation"],
  },
];

export const TIMELINE_START = 2011;
export const TIMELINE_END = 2026.6;
export const TIMELINE_TICKS = [2011, 2014, 2017, 2020, 2023, 2026] as const;

export type PathRole = {
  role: string;
  company: string;
  start: number;
  end: number;
  label: string;
  variant: "solid" | "side" | "now";
};

export const path: readonly PathRole[] = [
  {
    role: "Web Design & SEO Team Manager",
    company: "AutoManager, Inc.",
    start: 2011,
    end: 2016,
    label: "Team lead",
    variant: "solid",
  },
  {
    role: "Freelance Web Developer",
    company: "Self-employed",
    start: 2012,
    end: 2019,
    label: "Freelance",
    variant: "side",
  },
  {
    role: "Senior Developer",
    company: "Pepperdine University",
    start: 2016,
    end: 2021,
    label: "Senior Dev",
    variant: "solid",
  },
  {
    role: "Frontend Engineer",
    company: "Merlyn Mind",
    start: 2021,
    end: 2025,
    label: "AI ed-tech",
    variant: "solid",
  },
  {
    role: "Senior Software Engineer",
    company: "Emergence AI",
    start: 2025,
    end: 2026.55,
    label: "AI agents",
    variant: "now",
  },
];

export function yearPercent(year: number): string {
  const ratio = (year - TIMELINE_START) / (TIMELINE_END - TIMELINE_START);
  return `${(ratio * 100).toFixed(2)}%`;
}

export function spanPercent(start: number, end: number): string {
  return yearPercent(TIMELINE_START + (end - start));
}

export type StoryStat = {
  value: string;
  label: string;
  accent?: boolean;
};

export const story: readonly StoryStat[] = [
  {
    value: "6",
    label: "Designers, developers and SEO analysts managed at AutoManager",
  },
  {
    value: "20%+",
    label: "Client base growth while leading the AutoManager web team",
  },
  {
    value: "2019",
    label: "Award for innovation for the Pepperdine admissions platform",
    accent: true,
  },
  {
    value: "25+",
    label: "Engineers on the largest cross-functional team at Emergence AI",
  },
];

export type ExperienceItem = {
  years: string;
  role: string;
  place: string;
  bullets: readonly string[];
};

export const experience: readonly ExperienceItem[] = [
  {
    years: "2025–26",
    role: "Senior Software Engineer",
    place: "Emergence AI · New York, NY",
    bullets: [
      "Built frontend features for CRAFT, an enterprise platform that automates complex data pipelines from natural-language input, and for agent workflows supporting semiconductor engineering teams.",
      "Integrated LLM APIs to power a streaming chat interface and a live progress feed for long-running agent and pipeline tasks.",
      "Worked in cross-functional teams of 7 to 25+ engineers, adapting quickly to fast-moving product and architecture changes at an early-stage AI lab.",
    ],
  },
  {
    years: "2021–25",
    role: "Frontend Engineer",
    place: "Merlyn Mind · New York, NY",
    bullets: [
      "Built the Teacher Portal and Admin Portal for Symphony Classroom, an AI-powered voice assistant and hub for K-12 educators.",
      "Developed a Chrome extension enabling voice-driven web actions such as navigation, tab control and content lookup.",
      "Worked across the desktop app, web app and browser extension with React, TypeScript, Python, Docker and GCP.",
    ],
  },
  {
    years: "2016–21",
    role: "Senior Developer",
    place: "Pepperdine University · Malibu, CA",
    bullets: [
      "Built applications that automate university processes with JavaScript and Node.js.",
      "Created an admissions platform from scratch that won an award for innovation (2019) and was presented at a higher education conference.",
      "Managed and mentored student interns in the Application Development Internship program.",
    ],
  },
  {
    years: "2011–16",
    role: "Web Design & SEO Team Manager",
    place: "AutoManager, Inc. · Canoga Park, CA",
    bullets: [
      "Managed a team of six web designers, developers and SEO analysts.",
      "Designed custom sites for over 1,000 clients and grew the client base by more than 20%.",
    ],
  },
  {
    years: "2012–19",
    role: "Freelance Web Design & Development",
    place: "Self-employed · Los Angeles, CA",
    bullets: [
      "Delivered custom websites, UI/UX and SEO for clients.",
      "Helped build a large-scale automotive marketplace with a live auction feature using AngularJS, MongoDB and AWS.",
    ],
  },
];

export type SkillGroup = {
  title: string;
  items: readonly string[];
  emphasis: readonly string[];
};

export const skills: readonly SkillGroup[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "SQL", "Python", "Bash"],
    emphasis: ["TypeScript", "JavaScript"],
  },
  {
    title: "Frameworks",
    items: ["React", "Next.js", "Vue", "Node.js", "Express"],
    emphasis: ["React", "Next.js"],
  },
  {
    title: "Frontend",
    items: ["HTML5", "CSS3", "Tailwind CSS", "Vite", "UI/UX design"],
    emphasis: ["Tailwind CSS"],
  },
  {
    title: "State and APIs",
    items: ["Zustand", "TanStack Query", "GraphQL", "REST"],
    emphasis: [],
  },
  {
    title: "AI and LLM",
    items: ["LLM API integration", "Streaming UI", "Claude Code", "Cursor", "GitHub Copilot"],
    emphasis: ["LLM API integration", "Streaming UI"],
  },
  {
    title: "Practices",
    items: ["Design systems", "Design tokens and theming", "Accessibility", "i18n", "Core Web Vitals"],
    emphasis: ["Design systems", "Accessibility"],
  },
  {
    title: "Testing and CI/CD",
    items: ["Jest", "Vitest", "Playwright", "CI/CD"],
    emphasis: [],
  },
  {
    title: "Tooling",
    items: ["Storybook", "Turborepo", "Nx", "pnpm workspaces", "Feature flags"],
    emphasis: [],
  },
  {
    title: "Cloud and data",
    items: ["AWS", "GCP", "Docker", "MongoDB", "Git"],
    emphasis: [],
  },
];
