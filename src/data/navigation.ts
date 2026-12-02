export interface MegaMenuItem {
  title: string;
  description: string;
  href: string;
  icon: string;
}

export interface NavSection {
  label: string;
  href?: string;
  isMega?: boolean;
  items?: MegaMenuItem[];
}

export const NAV_LINKS: NavSection[] = [
  {
    label: "Product",
    isMega: true,
    items: [
      {
        title: "Ask AI Assistant",
        description: "Natural language query engine with cited sources.",
        href: "#features",
        icon: "Bot",
      },
      {
        title: "Knowledge Graph",
        description: "Visual mapping of team documents, owners, and links.",
        href: "#features",
        icon: "Network",
      },
      {
        title: "Document Intelligence",
        description: "Deep parsing of PDFs, spreadsheets, slides, and notes.",
        href: "#features",
        icon: "FileText",
      },
      {
        title: "Onboarding Co-Pilot",
        description: "Contextual answers and checklists for new team members.",
        href: "#features",
        icon: "Compass",
      },
      {
        title: "Enterprise Security",
        description: "Role-based permissions, SOC2 compliance, and audit logs.",
        href: "#features",
        icon: "ShieldCheck",
      },
      {
        title: "Knowledge Insights",
        description: "Analytics on common queries and content gaps.",
        href: "#features",
        icon: "BarChart3",
      },
    ],
  },
  {
    label: "Solutions",
    isMega: true,
    items: [
      {
        title: "Human Resources",
        description: "Instant answers for benefits, handbook, and company policies.",
        href: "#use-cases",
        icon: "Users",
      },
      {
        title: "Customer Support",
        description: "Fast, accurate answers drawn from product documentation.",
        href: "#use-cases",
        icon: "Headphones",
      },
      {
        title: "Operations & IT",
        description: "Standard operating procedures and system workflows.",
        href: "#use-cases",
        icon: "Cog",
      },
      {
        title: "Executive Leadership",
        description: "High-level summaries and rapid cross-functional visibility.",
        href: "#use-cases",
        icon: "Briefcase",
      },
    ],
  },
  {
    label: "Resources",
    isMega: true,
    items: [
      {
        title: "Interactive Tour",
        description: "Explore product workflows in an interactive preview.",
        href: "#why-brain",
        icon: "PlayCircle",
      },
      {
        title: "Integrations Directory",
        description: "Connect your team's existing apps and file storage.",
        href: "#integrations",
        icon: "Layers",
      },
      {
        title: "Frequently Asked Questions",
        description: "Security, citations, onboarding, and platform details.",
        href: "#faq",
        icon: "HelpCircle",
      },
      {
        title: "Security & Governance",
        description: "Review encryption standards and permission boundaries.",
        href: "#why-brain",
        icon: "Lock",
      },
    ],
  },
  {
    label: "Pricing",
    href: "#pricing",
    isMega: false,
  },
];
