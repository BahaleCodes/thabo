import type { ResumeData } from "@/app/lib/types";

const resumeData: ResumeData = {
  main: {
    name: "Thabo Mponya",
    title: "Azure Administrator & Software Engineer",
    tagline:
      "Azure administration and full-stack software engineering across C#/.NET, Vue.js and React/TypeScript — growing into systems architecture.",
    image: "thabo-mponya.jpg",
    email: "mollo.t.mponya@gmail.com",
    phone: "0795208970",
    location: "Johannesburg, South Africa",
    resumedownload: "/Thabo_Mponya_CV_Modern.pdf",
    contactmessage:
      "I am always open to discussing technology strategy, systems architecture, or potential collaborations.",
    social: [
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/thabo-mponya-6538a219b/",
        icon: "linkedin",
      },
      {
        name: "GitHub",
        url: "https://github.com/ThaboMollo",
        icon: "github",
      },
      {
        name: "Instagram",
        url: "https://www.instagram.com/materialteddybear/",
        icon: "instagram",
      },
    ],
  },
  about: {
    heading: "Philosophy & approach",
    paragraphs: [
      "I'm an Azure administrator and full-stack software engineer, currently a Senior Software Developer at Just Client Consulting. I keep Azure environments reliable, secure and cost-aware as a certified Azure Administrator Associate (AZ-104), and I build the applications that run on them: C#/.NET (ASP.NET Core) backends and RESTful APIs with Vue.js and React/TypeScript frontends.",
      "My focus is the craft of engineering: clean architecture, SOLID principles, reusable components, and understanding the business requirement before I reach for a solution. Over five years I grew from Junior to Senior Intermediate, and I'm now working toward systems architecture with AZ-305 and AZ-500.",
      "I care about growing the people around me. Across three intern cohorts I trained 13 interns who went on to become Junior Developers, Testers and Business Analysts, teaching code review, bug logging, Azure DevOps workflows and professional work ethic.",
    ],
    // One lowercase word per paragraph, shown large beside it.
    pillars: ["build", "architect", "mentor"],
    quote: {
      text: "Good architecture is earned one well-made decision at a time.",
    },
  },
  journey: {
    heading: "Career journey",
    milestones: [
      {
        phase: "Foundation",
        role: "Full-Stack Software Developer",
        organization: "Bahale Codes Software",
        period: "Oct 2020 – Apr 2021",
        summary:
          "Built full-stack solutions for web and desktop platforms, improving UI/UX and delivery speed for clients.",
        highlights: [
          "Developed RESTful APIs and database-backed systems with Django, PostgreSQL and MERN-stack components",
          "Produced high-fidelity Figma prototypes and UI designs to speed up development",
        ],
      },
      {
        phase: "Growth",
        role: "Software Engineer",
        organization: "Digital Solution Foundry",
        period: "May 2021 – May 2026",
        summary:
          "Promoted four times, from Junior to Senior Intermediate, while building web and mobile applications with C#/.NET, SQL Server, Vue.js and Flutter.",
        highlights: [
          "Designed and consumed RESTful APIs connecting backend services to component-based frontends",
          "Known for reliable delivery: fixes held through QA and were rarely reopened",
          "Administered and maintained the team's Azure cloud environments and CI/CD pipelines after earning AZ-104",
          "Trained 3 intern cohorts, developing 13 interns into Junior Developers, Testers and Business Analysts",
        ],
      },
      {
        phase: "Now",
        role: "Senior Software Developer",
        organization: "Just Client Consulting",
        period: "Aug 2026 – Present",
        summary:
          "Delivering full-stack software for consultancy clients on C#/.NET backends and modern JavaScript frontends.",
        highlights: [
          "Turn client business requirements into technical designs, estimates and production-ready features",
          "Work directly with client stakeholders and internal teams across the full project lifecycle",
        ],
      },
    ],
    credentials: [
      { label: "Degree", detail: "BSc Information Technology, North-West University" },
      { label: "Microsoft Azure", detail: "Fundamentals (AZ-900) and Administrator Associate (AZ-104)" },
      { label: "In progress", detail: "AZ-305 Solutions Architect and AZ-500 Security Engineer" },
      { label: "Additional", detail: "Cisco DevNet Associate, Ethical Hacking (Udemy), MERN Stack Deployment" },
    ],
  },
  expertise: {
    heading: "Domain expertise",
    domains: [
      {
        title: "Azure Administration & Cloud",
        description:
          "Administering Azure environments for reliability, security, and cost efficiency — resources, identity, and delivery pipelines.",
        skills: ["Azure Administration", "AZ-104 & AZ-900", "Identity & Access", "Azure DevOps", "CI/CD Pipelines", "Docker", "Linux"],
      },
      {
        title: "Backend & data",
        description:
          "ASP.NET Core services and RESTful APIs over relational and document databases, built to be secure and maintainable.",
        skills: ["C# .NET", "ASP.NET Core", "Node.js", "Django", "Laravel", "SQL Server", "PostgreSQL", "MongoDB"],
      },
      {
        title: "Frontend & mobile",
        description:
          "Component-based interfaces in Vue.js and React/TypeScript, mobile apps in Flutter, and Figma prototypes to agree the UI early.",
        skills: ["Vue.js", "React", "TypeScript", "Next.js", "Flutter", "HTML5 / CSS3", "Figma"],
      },
      {
        title: "Architecture & practice",
        description:
          "Clean architecture and SOLID design across the full project lifecycle, plus mentoring that grows junior talent.",
        skills: ["Clean Architecture", "SOLID", "Design Patterns", "Agile Delivery", "Code Review", "Mentorship"],
      },
    ],
  },
  ai: {
    heading: "Working with AI",
    paragraphs: [
      "I treat AI as an engineering collaborator, not an autocomplete. My workflow is spec-driven: before writing code, I work with Claude and ChatGPT to brainstorm the problem, pin down requirements, and write a clear specification.",
      "From that spec I generate an implementation plan broken into small, reviewable tasks, then build against it — using the models to draft, refactor, and review while I own the architecture and the decisions. This very site was rebuilt in Next.js exactly this way.",
      "The result is speed without losing rigor: specs catch ambiguity early, plans keep scope honest, and AI-assisted review lifts code quality.",
    ],
    workflow: ["Brainstorm", "Spec", "Plan", "Implement", "Review"],
  },
  projects: {
    heading: "Featured work",
    // `slug` is the GitHub repo name (used for the API lookup); `name` is what's shown.
    repos: [
      {
        slug: "ClinicOS",
        name: "BabyBlue",
        blurb:
          "Mobile-first patient queue app, formerly ClinicOS. Patients scan a QR code to join a clinic's walk-in queue and track their live position in real time, with no login.",
        tags: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
        liveUrl: "https://clinic-os-ui.vercel.app/",
      },
      {
        slug: "apex_motus",
        name: "Apex Motus",
        blurb:
          "Corporate holding-company website with serverless contact handling and AI-assisted diagnostics on the OpenAI API.",
        tags: ["Next.js", "TypeScript", "Tailwind", "OpenAI"],
        liveUrl: "https://apexmotus.co.za/",
      },
      {
        slug: "prdf-lms",
        name: "PRDF",
        blurb:
          "Learning management system with separate client and admin portals, backed by an ASP.NET Core Clean Architecture API and Supabase with row-level security.",
        tags: ["React", "TypeScript", "ASP.NET Core", "Supabase"],
        liveUrl: "https://prdf-lms.vercel.app/",
      },
      {
        slug: "tsebo_IQ",
        name: "tseboIQ",
        blurb:
          "AI-assisted talent-intelligence platform for South African job seekers, with three-layer job matching: keyword, weighted scoring and OpenAI embeddings.",
        tags: ["React", "Vite", "Supabase", "OpenAI"],
        liveUrl: "https://tseboiq.netlify.app/",
      },
      {
        slug: "Julius",
        blurb:
          "Offline-first, installable PWA for personal budgeting in ZAR, with a safe-to-spend dashboard, bank-statement import and optional cloud sync.",
        tags: ["Next.js", "TypeScript", "Supabase", "PWA"],
        liveUrl: "https://julius-omega.vercel.app/dashboard",
      },
      {
        slug: "scanYa",
        name: "ScanYa",
        blurb:
          "Booking-first event and asset platform with QR-led discovery, availability lookup, conflict-checked booking requests and owner approval flows.",
        tags: ["React", "TypeScript", "Node.js", "Express"],
        liveUrl: "https://scanya.vercel.app/",
      },
      {
        slug: "phiri",
        name: "Phiri",
        blurb:
          "Marketing landing site for a financial-planning service, with a consultation-booking modal and self-hosted assets.",
        tags: ["Next.js", "React 19", "TypeScript"],
        liveUrl: "https://phiri-web.vercel.app/",
      },
      {
        slug: "dopest",
        name: "Dopest Media Production",
        blurb:
          "Responsive photography portfolio and booking site with quote requests and animated sections.",
        tags: ["Next.js", "React 19", "Tailwind CSS 4", "Framer Motion"],
        liveUrl: "https://dopest-phi.vercel.app/",
      },
    ],
  },
  analytics: {
    trackingId: "UA-110570651-1",
  },
};

export default resumeData;
