/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO DATA — THEO A
 * ============================================================================
 *
 * All personal information, skills, projects, experience, achievements,
 * certifications, InviteKart details, and SEO metadata live in this single file.
 *
 * MAINTENANCE GUIDE:
 * 1. Change Profile Information:
 *    - Edit `portfolio.personal` (name, role, bio, email, location, availability).
 *    - To replace your portrait, place a new image at `public/theo.jpg` (or update
 *      `personal.photo` to match the new filename in `public/`).
 *
 * 2. Change Resume:
 *    - Replace `public/resume.pdf` with your latest PDF, or update `personal.resume`.
 *
 * 3. Update Social Links:
 *    - Edit `portfolio.social` (github, linkedin, instagram).
 *
 * 4. Add or Remove a Project:
 *    - Add a new `ProjectItem` object to `portfolio.projects`, or remove one.
 *    - Set `featured: true` for large editorial cards, or `featured: false` for
 *      compact supporting cards.
 *    - Omit `liveUrl` or `githubUrl` (or leave undefined) to automatically hide
 *      those buttons in the UI.
 *
 * 5. Update Project Images:
 *    - Place screenshots in `public/projects/` (e.g., `public/projects/skyroute.png`).
 *    - Set `image: "/projects/skyroute.png"` on that project.
 *    - If `image` is omitted, a clean architectural placeholder with the
 *      project's initials and grid pattern is rendered automatically.
 *
 * 6. Add an Experience:
 *    - Append or prepend an `ExperienceItem` object in `portfolio.experience`.
 *
 * 7. Add a Certification:
 *    - Add a `CertificationItem` object to `portfolio.certifications`.
 *    - Optional fields (`issueDate`, `image`, `pdfUrl`, `credentialUrl`) are
 *      hidden automatically when omitted.
 * ============================================================================
 */

export interface PersonalInfo {
  name: string;
  shortName: string;
  role: string;
  roles: string[];
  eyebrow: string;
  heroTitle: string;
  welcomeLine: string;
  positioningStatement: string;
  aboutParagraphs: string[];
  photo: string;
  resume: string;
  email: string;
  location: string;
  education: string;
  college: string;
  currentStatus: string;
  availability: boolean;
  availabilityText: string;
}

export interface SocialLinksData {
  github: string;
  linkedin: string;
  instagram: string;
  whatsapp?: string;
}

export interface SeoConfig {
  siteUrl: string;
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
}

export interface QuickFact {
  label: string;
  value: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  initials: string;
  featured: boolean;
  description: string;
  outcome?: string;
  demoNote?: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
  visualAccent?: "grid" | "radar" | "route" | "nodes" | "terminal" | "store" | "pulse" | "dashboard";
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization?: string;
  period?: string;
  description?: string;
  link?: {
    label: string;
    url: string;
  };
}

export interface AchievementItem {
  id: string;
  number: string;
  title: string;
  highlights: string[];
  meta?: string;
  certificateUrl?: string;
}

export type CertificationCategory = "Internships" | "Courses" | "Hackathons";

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: CertificationCategory;
  issueDate?: string;
  image?: string;
  pdfUrl?: string;
  credentialUrl?: string;
}

export interface InviteKartInfo {
  sectionNumber: string;
  sectionLabel: string;
  heading: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaUrl: string;
  previewImage?: string;
}

export interface ContactInfo {
  heading: string;
  description: string;
}

export interface PortfolioData {
  personal: PersonalInfo;
  social: SocialLinksData;
  seo: SeoConfig;
  marqueeTech: string[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  achievements: AchievementItem[];
  certifications: CertificationItem[];
  inviteKart: InviteKartInfo;
  contact: ContactInfo;
}

export const portfolio: PortfolioData = {
  personal: {
    name: "Theo A",
    shortName: "Theo A.",
    role: "Full-Stack Developer",
    roles: [
      "Full-Stack Developer",
      "AI Solutions Builder",
      "Founder, InviteKart",
    ],
    eyebrow: "WELCOME TO MY PORTFOLIO",
    heroTitle: "THEO A",
    welcomeLine:
      "Welcome — I'm Theo, a Computer Science student from Dindigul who builds full-stack web apps, AI-powered tools, and InviteKart.",
    positioningStatement:
      "Computer Science student at PSNA College of Engineering and Technology, Dindigul. I build full-stack web applications and AI-powered tools, and I founded InviteKart.",
    aboutParagraphs: [
      "I'm Theo, a Computer Science Engineering student at PSNA College of Engineering and Technology in Dindigul.",
      "I work on full-stack web development, Python programming, and AI-powered projects. I enjoy building practical solutions, participating in hackathons, and turning ideas into working products.",
      "Alongside my academic journey, I work as a freelance developer, helping businesses establish their online presence. I'm also building InviteKart, a digital invitation platform for modern celebrations.",
    ],
    photo: "/theo.png",
    resume: "/resume.pdf",
    email: "smileytheo0609@gmail.com",
    location: "Dindigul, Tamil Nadu, India",
    education: "B.E. Computer Science and Engineering",
    college: "PSNA College of Engineering and Technology",
    currentStatus: "Student",
    availability: true,
    availabilityText: "Open to internships and freelance projects",
  },

  social: {
    github: "https://github.com/Smily-Theo",
    linkedin: "https://www.linkedin.com/in/theo0609/",
    instagram:
      "https://www.instagram.com/_theooooo.__?jplx=MWZpYmpuemdjM2Rzeg%3D%3D&utm_source=qr",
    whatsapp: "https://wa.me/919080431349",
  },

  seo: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://theo-a.vercel.app",
    title: "Theo A — Full-Stack Developer & Founder of InviteKart",
    description:
      "Personal developer portfolio of Theo A, Computer Science Engineering student at PSNA College of Engineering and Technology, Dindigul. Full-stack web applications, AI tools, and InviteKart.",
    keywords: [
      "Theo A",
      "Full-Stack Developer",
      "Portfolio",
      "InviteKart",
      "PSNA College of Engineering and Technology",
      "Dindigul",
      "React",
      "Next.js",
      "Python",
      "AI Solutions",
    ],
    ogImage: "/theo.png",
  },

  marqueeTech: [
    "Python",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "Flask",
    "Tailwind CSS",
    "Git",
    "GitHub",
  ],

  skills: [
    {
      category: "Languages",
      items: ["Python", "JavaScript", "TypeScript", "C", "C++"],
    },
    {
      category: "Frontend",
      items: ["React", "HTML", "CSS", "Tailwind CSS", "Bootstrap"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express", "Flask"],
    },
    {
      category: "Database",
      items: ["SQLite", "SQL"],
    },
    {
      category: "Tools",
      items: ["Git", "GitHub", "VS Code", "Figma"],
    },
  ],

  projects: [
    {
      id: "skyroute-intelligence",
      title: "SkyRoute Intelligence",
      initials: "SR",
      featured: true,
      description:
        "An intelligent flying-car route planner and vertiport network simulator for Tamil Nadu's 38 districts. Compares traditional road journeys with eVTOL door-to-door journeys and evaluates potential takeoff and landing locations.",
      outcome: "38 districts modelled · 11 unit tests",
      technologies: ["Python API", "Vanilla JavaScript", "Leaflet"],
      liveUrl: "https://skyroute-web.vercel.app",
      githubUrl: "https://github.com/Smily-Theo/skyRoute",
      image: "/projects/SkyRoute.jpeg",
      visualAccent: "radar",
    },
    {
      id: "pathwise",
      title: "PATHWISE",
      initials: "PW",
      featured: true,
      description:
        "An accessible walking navigation platform that ranks routes based on comfort and accessibility. Includes stair-free paths, quieter streets, shaded sections, route explanations, and community path reports. Built in approximately one hour during the Code Variant: Protocol 03 hackathon hostile-takeover round.",
      outcome: "Built in ~1 hour · Protocol 03 finalist",
      demoNote: "Demo may take ~30s to wake",
      technologies: ["React", "Express", "Leaflet"],
      liveUrl: "https://protocol-3-2.onrender.com",
      githubUrl: "https://github.com/Smily-Theo/pathwise",
      image: "/projects/PathWise.png",
      visualAccent: "route",
    },
    {
      id: "blood-connect",
      title: "Blood Connect",
      initials: "BC",
      featured: true,
      description:
        "A blood donor and hospital matching platform with role-based dashboards, JWT authentication, and bcrypt password hashing.",
      outcome: "JWT auth · role dashboards",
      demoNote: "Demo may take ~30s to wake",
      technologies: ["Node.js", "Express", "JavaScript"],
      liveUrl: "https://bloodconnect-82zz.onrender.com",
      githubUrl: "https://github.com/Smily-Theo/blood-connect",
      image: "/projects/BloodConnect.png",
      visualAccent: "nodes",
    },
    {
      id: "food-saver-ai",
      title: "Food Saver AI",
      initials: "FS",
      featured: false,
      description:
        "A web application focused on reducing food waste through an AI-powered experience.",
      technologies: ["React", "Express"],
      liveUrl: "https://food-saver-ai-lyart.vercel.app",
      visualAccent: "dashboard",
    },
    {
      id: "code-quest",
      title: "Code Quest",
      initials: "CQ",
      featured: false,
      description:
        "A gamified Python learning platform designed to make programming practice more interactive.",
      technologies: ["Flask", "SQLite"],
      githubUrl: "https://github.com/Smily-Theo/code-quest",
      image: "/projects/CodeQuest.png",
      visualAccent: "terminal",
    },
    {
      id: "abinaya-store",
      title: "Abinaya Store",
      initials: "AS",
      featured: false,
      description:
        "A live business website for a local studio and gift store in Dindigul.",
      technologies: ["Web Development", "UI Design"],
      liveUrl: "https://abinayastores-dgl.vercel.app",
      image: "/projects/ABINAYA.png",
      visualAccent: "store",
    },
    {
      id: "psr-hospitals",
      title: "PSR Hospitals",
      initials: "PH",
      featured: false,
      description:
        "A professional website created for a hospital to establish its online presence and communicate its services.",
      technologies: ["Web Development", "Responsive UI"],
      liveUrl: "https://psrhospitals.vercel.app",
      image: "/projects/PSR.png",
      visualAccent: "pulse",
    },
  ],

  experience: [
    {
      id: "invitekart-founder",
      role: "Founder",
      organization: "InviteKart",
      period: "2026–Present",
      description:
        "Building digital invitation websites for weddings, birthdays, housewarmings, and other celebrations.",
      link: {
        label: "Instagram",
        url: "https://www.instagram.com/invitekart.in/",
      },
    },
    {
      id: "freelance-web-developer",
      role: "Freelance Web Developer",
      description:
        "Working on websites for local businesses and practical client requirements.",
    },
    {
      id: "codsoft-python-intern",
      role: "Python Programming Intern",
      organization: "CodSoft",
      period: "September–October 2026",
    },
    {
      id: "smarted-campus-ambassador",
      role: "Campus Ambassador",
      organization: "SmartED Innovations",
      description:
        "Representing the organization and participating in campus engagement activities.",
    },
    {
      id: "team-herzel-lead",
      role: "Team Lead",
      organization: "Team HERZEL",
      description: "AIRA 2035 Hackathon.",
    },
  ],

  achievements: [
    {
      id: "python-web-scraper-challenge",
      number: "01",
      title: "Python Web Scraper Challenge",
      meta: "Adoraxe",
      highlights: [
        "Second Runner-up in the Python Web Scraper Challenge organised by Adoraxe.",
      ],
      certificateUrl: "/certificates/d96d77de-60ea-4421-be38-c671e98e45c4.pdf",
    },
    {
      id: "code-variant-protocol-03",
      number: "02",
      title: "Code Variant: Protocol 03",
      highlights: [
        "SkyRoute shortlisted in the Top 50 out of approximately 1,000 participants.",
        "Built PATHWISE in approximately one hour during the hostile-takeover round.",
        "Finished 23rd with 78.5 marks.",
      ],
      certificateUrl: "/certificates/code-variant-protocol-03-top-50.pdf",
    },
    {
      id: "laserhacks-2026",
      number: "03",
      title: "LaserHacks 2026",
      highlights: ["Project: CareGuard AI."],
      certificateUrl:
        "/certificates/2nd LaserHack 2026 Presentation Certificate-17.pdf",
    },
    {
      id: "crsu-hackathon-2026",
      number: "04",
      title: "CRSU Hackathon 2026",
      highlights: ["Project: Applied Machine Learning."],
      certificateUrl: "/certificates/Certificate_of_Participation_Theo_A.pdf",
    },
    {
      id: "elite-coders-brain-blitz",
      number: "05",
      title: "Elite Coders Brain Blitz",
      highlights: ["Assessment score: 85%."],
    },
  ],

  certifications: [
    {
      id: "tata-cybersecurity-forage",
      title: "Tata Cybersecurity Analyst Job Simulation (IAM)",
      issuer: "Forage",
      category: "Internships",
      issueDate: "December 16, 2026",
      pdfUrl: "/certificates/Forage Certificate.pdf",
    },
    {
      id: "python-internship-codsoft",
      title: "Python Programming Internship",
      issuer: "CodSoft",
      category: "Internships",
      issueDate: "September–October 2026",
      pdfUrl: "/certificates/Theo A (1).pdf",
    },
    {
      id: "c-cpp-iit-bombay",
      title: "C and C++ Training",
      issuer: "Spoken Tutorial, IIT Bombay",
      category: "Courses",
    },
  ],

  inviteKart: {
    sectionNumber: "07",
    sectionLabel: "BUILDING SOMETHING",
    heading: "Building InviteKart.",
    description:
      "Digital invitation websites for weddings, birthdays, housewarmings, and every celebration. Music, countdowns, galleries, maps, and RSVP — everything in one shareable link.",
    features: ["Music", "Countdowns", "Galleries", "Maps", "RSVP"],
    ctaLabel: "Instagram @invitekart.in",
    ctaUrl: "https://www.instagram.com/invitekart.in/",
  },

  contact: {
    heading: "Let's build something.",
    description:
      "Have a project, an idea, or an opportunity? I'd be happy to connect.",
  },
};
