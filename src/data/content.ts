export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  tag: string;
}

export const WHY_BRAIN_CARDS: BenefitItem[] = [
  {
    id: "single-source",
    title: "One source of truth for company knowledge",
    description: "Eliminate scattered folders. Company Brain brings together handbooks, shared drives, team chats, and client guides into one organized company workspace.",
    iconName: "Database",
    tag: "Unified Workspace",
  },
  {
    id: "instant-answers",
    title: "Instant answers with source references",
    description: "Every answer links directly to the exact document, page, and latest update so your team can verify decisions in one click.",
    iconName: "FileCheck2",
    tag: "Verified Answers",
  },
  {
    id: "faster-onboarding",
    title: "Faster onboarding for every new hire",
    description: "Help new employees find company policies, team workflows, and client context on their own, cutting onboarding time from weeks to days.",
    iconName: "Sparkles",
    tag: "Rapid Onboarding",
  },
  {
    id: "enterprise-security",
    title: "Enterprise-grade privacy and role-based access",
    description: "Team members only see documents they are approved to view. Your private business data is never shared or used to train external public models.",
    iconName: "ShieldCheck",
    tag: "Data Privacy",
  },
];

export interface TabFeature {
  id: string;
  name: string;
  badge: string;
  title: string;
  description: string;
  bullets: string[];
  linkText: string;
  accent: string;
}

export const FEATURE_TABS: TabFeature[] = [
  {
    id: "ask-ai",
    name: "Ask AI",
    badge: "Conversational Search",
    title: "Business answers that speak your company's language",
    description: "Ask cross-department questions in plain English. Company Brain brings together scattered policies, proposals, and team updates into clear, accurate answers.",
    bullets: [
      "Natural plain-language search across every department",
      "Direct page citations and verified document links",
      "Follow-up questions with full business context",
    ],
    linkText: "Explore conversational search",
    accent: "brain",
  },
  {
    id: "knowledge-graph",
    name: "Knowledge Map",
    badge: "Connected Workspace",
    title: "Connect projects, teams, and key business documents",
    description: "Automatically see which files belong together, identify subject matter owners, and spot outdated policies across your company.",
    bullets: [
      "Visual map linking teams, clients, and key documents",
      "Automatic alerts for duplicate or outdated files",
      "Clear document ownership across departments",
    ],
    linkText: "See connected workspace",
    accent: "electric",
  },
  {
    id: "document-intelligence",
    name: "Document Intelligence",
    badge: "Smart Reading",
    title: "Reads reports, spreadsheets, decks, and contracts effortlessly",
    description: "From multi-page financial summaries to client agreements and slide decks, Company Brain extracts key figures, tables, and terms accurately.",
    bullets: [
      "Accurate reading for scanned PDFs, contracts, and decks",
      "Financial table lookup and cross-document checks",
      "Version comparison so teams always use the latest copy",
    ],
    linkText: "Learn about document reading",
    accent: "brain",
  },
  {
    id: "onboarding-assistant",
    name: "Onboarding Assistant",
    badge: "New Hire Success",
    title: "A 24/7 mentor for every new team member",
    description: "Turn your standard onboarding handbooks into an interactive guide. New hires get immediate answers to 'Where do I find...?' without interrupting managers.",
    bullets: [
      "Role-specific starter guides and recommended reading",
      "Instant glossary for internal company terms and acronyms",
      "Guided onboarding milestones and progress check-ins",
    ],
    linkText: "Accelerate team ramp-up",
    accent: "accentPink",
  },
  {
    id: "admin-security",
    name: "Access & Governance",
    badge: "Private by Design",
    title: "Permissions matched directly to your company directory",
    description: "Automatically respects your existing Google Workspace, Microsoft 365, or company directory rules. If someone cannot open a file in Drive, they never see it in answers.",
    bullets: [
      "Existing team permissions synced automatically",
      "Enterprise-grade privacy and end-to-end encryption",
      "Clear activity reports for leadership and compliance",
    ],
    linkText: "Review privacy & trust",
    accent: "electric",
  },
  {
    id: "analytics",
    name: "Business Insights",
    badge: "Knowledge Insights",
    title: "Discover what your teams ask most and what is missing",
    description: "Gain clear visibility into the questions employees ask most, helping leadership update missing playbooks and training guides before bottlenecks happen.",
    bullets: [
      "Highlights unanswered questions to spot missing guides",
      "Departmental trends across HR, Sales, and Operations",
      "Most-referenced policies and handbook usage insights",
    ],
    linkText: "Discover business insights",
    accent: "brain",
  },
];

export interface AISectionCard {
  id: string;
  tag: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  accentColor: string;
  highlights: string[];
}

export const AI_PILLARS: AISectionCard[] = [
  {
    id: "answers",
    tag: "01 / FIND",
    title: "Answers",
    tagline: "Ask anything, get verified answers with exact sources.",
    description: "No more digging through long slide decks or buried chat threads. Company Brain delivers clear answers with exact source links in seconds.",
    iconName: "MessageSquareQuote",
    accentColor: "from-brain-600/20 to-brain-500/5",
    highlights: ["Verified citations", "Cross-document answers", "High-confidence results"],
  },
  {
    id: "acts",
    tag: "02 / EXECUTE",
    title: "Acts",
    tagline: "Drafts client replies, summarizes contracts, and prepares briefs.",
    description: "Beyond simple search, Company Brain turns company knowledge into action. Draft customer responses from approved playbooks, summarize vendor contracts, and prepare meeting briefs.",
    iconName: "Zap",
    accentColor: "from-electric-600/20 to-electric-500/5",
    highlights: ["Client-ready drafting", "Executive summaries", "Meeting brief prep"],
  },
  {
    id: "anticipates",
    tag: "03 / PROTECT",
    title: "Anticipates",
    tagline: "Flags outdated policies, discrepancies, and knowledge gaps.",
    description: "Company policies change over time. Company Brain proactively spots conflicting rules across workspaces and alerts document owners before teams rely on old information.",
    iconName: "Compass",
    accentColor: "from-accentPink-500/20 to-brain-500/5",
    highlights: ["Outdated policy alerts", "Conflict detection", "Owner notifications"],
  },
];

export interface IntegrationItem {
  name: string;
  category: string;
  iconName: string;
  color: string;
}

export const INTEGRATIONS_LIST: IntegrationItem[] = [
  { name: "Documents", category: "Files & Policies", iconName: "FileText", color: "#16365D" },
  { name: "Team Chat", category: "Messaging", iconName: "MessageSquare", color: "#2B5B8C" },
  { name: "Business Email", category: "Communications", iconName: "Mail", color: "#3B6E9C" },
  { name: "Support Desk", category: "Client Care", iconName: "LifeBuoy", color: "#D97706" },
  { name: "Cloud Drive", category: "Shared Folders", iconName: "HardDrive", color: "#059669" },
  { name: "Company Wiki", category: "Handbooks", iconName: "BookOpen", color: "#25507A" },
  { name: "Client Proposals", category: "Sales Enablement", iconName: "Briefcase", color: "#16365D" },
  { name: "Spreadsheets", category: "Financials & Data", iconName: "Table", color: "#0D9488" },
  { name: "Presentations", category: "Executive Decks", iconName: "Presentation", color: "#EA580C" },
  { name: "CRM & Accounts", category: "Revenue", iconName: "BarChart3", color: "#1E40AF" },
  { name: "Calendar", category: "Meetings", iconName: "Calendar", color: "#3B6E9C" },
  { name: "Notes & Tasks", category: "Operations", iconName: "CheckSquare", color: "#16A34A" },
];

export interface StatItem {
  id: string;
  label: string;
  displayValue: string;
  targetNumber: number;
  suffix: string;
  subtext: string;
}

export const STATS_LIST: StatItem[] = [
  {
    id: "speed",
    label: "Average Answer Time",
    displayValue: "< 2s",
    targetNumber: 2,
    suffix: "s",
    subtext: "Instant answers across all your company files",
  },
  {
    id: "citations",
    label: "Direct Source Citations",
    displayValue: "100%",
    targetNumber: 100,
    suffix: "%",
    subtext: "Every answer backed by the exact source file",
  },
  {
    id: "permissions",
    label: "Department Access Control",
    displayValue: "100% Private",
    targetNumber: 0,
    suffix: " Leaks",
    subtext: "Respects your existing team and folder permissions",
  },
  {
    id: "coverage",
    label: "Business File Formats",
    displayValue: "50+",
    targetNumber: 50,
    suffix: "+",
    subtext: "From PDFs and contracts to spreadsheets and chats",
  },
];

// =========================================================================
// REPLACE WITH REAL TESTIMONIALS
// Note: The entries below are strictly PLACEHOLDERS for development & demo.
// Do not use real people or real company names in production.
// =========================================================================
export interface TestimonialItem {
  id: string;
  quote: string;
  authorTitle: string;
  companyPlaceholder: string;
  verifiedMetric: string;
  avatarSeed: string;
}

export const TESTIMONIALS_LIST: TestimonialItem[] = [
  {
    id: "test-1",
    quote: "Our support and operations teams used to lose 45 minutes every morning hunting through nested folders. Company Brain gave us a single, trusted search workspace that never guesses.",
    authorTitle: "Operations Director",
    companyPlaceholder: "Global Logistics Organization",
    verifiedMetric: "85% reduction in repetitive team questions",
    avatarSeed: "OD",
  },
  {
    id: "test-2",
    quote: "Onboarding used to pull our senior managers out of client meetings constantly. Now new hires get instant answers on pricing, policies, and client playbooks directly from our approved docs.",
    authorTitle: "VP of Client Success",
    companyPlaceholder: "Fast-Growing B2B Enterprise",
    verifiedMetric: "Onboarding ramp time reduced by 14 days",
    avatarSeed: "VP",
  },
  {
    id: "test-3",
    quote: "The source citation feature is what sold our leadership committee. Whenever an answer is returned, the exact policy paragraph is linked right beside it.",
    authorTitle: "Head of People & Culture",
    companyPlaceholder: "Professional Services Firm",
    verifiedMetric: "100% verifiable policy guidance",
    avatarSeed: "HP",
  },
];

export interface PersonaItem {
  id: string;
  role: string;
  tagline: string;
  benefit: string;
  iconName: string;
  quote: string;
  features: string[];
}

export const USE_CASES_LIST: PersonaItem[] = [
  {
    id: "hr",
    role: "People & HR Teams",
    tagline: "Automate repetitive policy questions",
    benefit: "Resolve recurring inquiries about leave, benefits, and company guidelines immediately while keeping confidential records private.",
    iconName: "HeartHandshake",
    quote: "No more answering 'What is the holiday rollover policy?' five times every week.",
    features: ["Handbook auto-sync", "Benefits guidance", "Leave policy assistant"],
  },
  {
    id: "support",
    role: "Customer Support & Success",
    tagline: "Empower front-line teams with truth",
    benefit: "Give client-facing teams immediate access to product guides, approved answers, and recent updates while on customer calls.",
    iconName: "Headphones",
    quote: "Managers and agents resolve client questions in minutes without chasing specialists.",
    features: ["Client answer lookup", "Product guide search", "Policy verification"],
  },
  {
    id: "operations",
    role: "Sales & Operations",
    tagline: "Centralize playbooks and vendor contracts",
    benefit: "Make standard operating procedures and sales playbooks instantly actionable. Surface vendor contracts and client onboarding steps in seconds.",
    iconName: "Cog",
    quote: "Cross-team handoffs, pricing approvals, and vendor checklists are finally standardized.",
    features: ["Proposal templates", "Vendor contract lookup", "Onboarding checklists"],
  },
  {
    id: "leadership",
    role: "Leadership & Strategy",
    tagline: "Get high-level clarity across teams",
    benefit: "Summarize quarterly updates, board decks, and department goals without scheduling another alignment meeting.",
    iconName: "Compass",
    quote: "Clear visibility across all department goals and deliverables in plain language.",
    features: ["Executive summaries", "Cross-team progress tracking", "Risk visibility"],
  },
];

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_LIST: FAQItem[] = [
  {
    id: "security",
    question: "How does Company Brain protect our confidential business data?",
    answer: "Your privacy is fundamental. Company Brain runs in an isolated, bank-grade encrypted environment. Your proprietary documents, client contracts, and internal chats are never shared or used to train external public AI models.",
  },
  {
    id: "sources",
    question: "Which file formats and business tools does it connect to?",
    answer: "Company Brain connects with over 50 business tools including Google Drive, Microsoft 365, Notion, Slack, Confluence, Jira, and shared drives. It reads PDFs, spreadsheets, slide decks, and documents with full table support.",
  },
  {
    id: "accuracy",
    question: "How do you guarantee answer accuracy and avoid wrong guesses?",
    answer: "Every response is grounded strictly in your company's approved documents and includes clickable source links for every statement. If an answer is not in your company files, the assistant clearly says so instead of guessing.",
  },
  {
    id: "setup",
    question: "How long does onboarding and setup take for our organization?",
    answer: "Most companies are up and running in under 30 minutes. Simply connect your existing shared drives or team chat tools with one-click sign-in—your files are indexed automatically in the background without disrupting daily work.",
  },
  {
    id: "access-control",
    question: "How do team permissions work across departments?",
    answer: "Company Brain automatically follows the permission groups in your existing company directory. If an employee does not have access to a confidential HR or executive file in your shared drive, Company Brain will never show it in their results.",
  },
  {
    id: "pricing",
    question: "What pricing plans are available for growing teams?",
    answer: "We offer flexible plans tailored to your company size: Starter (for teams up to 50 members), Business (with advanced integrations, insights, and custom connectors), and Enterprise (dedicated private workspace, custom SLAs, and dedicated onboarding support). Contact our team for a guided pilot.",
  },
];

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Conversational Search", href: "#features" },
      { label: "Knowledge Map", href: "#features" },
      { label: "Document Intelligence", href: "#features" },
      { label: "Enterprise Privacy", href: "#features" },
      { label: "Connected Tools", href: "#integrations" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Human Resources", href: "#use-cases" },
      { label: "Customer Support", href: "#use-cases" },
      { label: "Sales & Operations", href: "#use-cases" },
      { label: "Executive Leadership", href: "#use-cases" },
      { label: "New Hire Onboarding", href: "#use-cases" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Interactive Demo", href: "#product-tour" },
      { label: "Privacy & Trust", href: "#why-brain" },
      { label: "Customer Stories", href: "#testimonials" },
      { label: "Frequently Asked Questions", href: "#faq" },
      { label: "System Status", href: "#status" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#about" },
      { label: "Careers", href: "#careers" },
      { label: "Insights & Guides", href: "#blog" },
      { label: "Press Kit", href: "#press" },
      { label: "Contact Us", href: "#contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
      { label: "Data Protection", href: "#dpa" },
      { label: "Cookie Preferences", href: "#cookies" },
    ],
  },
];
