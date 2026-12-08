export interface SkillItem {
  name: string;
  tag?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: "code" | "cloud" | "server" | "database" | "wrench";
  accent: "purple" | "cyan" | "blue";
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Security & DevOps" | "Cloud & Web";
  period: string;
  organization: string;
  description: string;
  problem: string;
  solution: string;
  outcome: string;
  techStack: string[];
  features: string[];
  screenshotUrl?: string;
  screenshotLabel: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  type: string;
  duration: string;
  location: string;
  summary: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  grade?: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  type: "certification" | "achievement";
  badge: string;
  summary: string;
  credentialUrl?: string;
}

export interface PortfolioConfig {
  personal: {
    name: string;
    initials: string;
    primaryTitle: string;
    animatedTitles: string[];
    tagline: string;
    bio: string[];
    objective: string;
    location: string;
    email: string;
    languages: string[];
    availability: {
      available: boolean;
      label: string;
    };
    avatarUrl?: string;
    resumeUrl: string;
    resumeFileName: string;
    socials: {
      github?: string;
      linkedin?: string;
    };
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  bentoHighlights: {
    id: string;
    eyebrow: string;
    metric: string;
    label: string;
    detail: string;
    accent: "purple" | "cyan" | "blue";
  }[];
  specializations: {
    title: string;
    description: string;
  }[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
}

export function isValidHttpUrl(url?: string): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export const portfolioConfig: PortfolioConfig = {
  personal: {
    name: "Shamim Akhtar",
    initials: "SA",
    primaryTitle: "Front-End Web Developer & Cloud / DevOps Practitioner",
    animatedTitles: [
      "Front-End Web Developer",
      "Cloud & Security BCA Candidate",
      "OCI Certified DevOps Practitioner",
      "WordPress & Web Security Builder",
    ],
    tagline:
      "Building secure web applications, responsive user interfaces, and cloud-ready infrastructure backed by Oracle Cloud certifications and hands-on CI/CD experience.",
    bio: [
      "At TCS iON, I contributed to the development of a CAPTCHA verification service designed to secure a web-based application against automated attacks during a three-month tenure ending in October 2025. Collaborating with the engineering team, I worked with containerization, Jenkins, and automated pipelines to strengthen application security.",
      "I am currently completing a Bachelor of Computer Applications (BCA) in Cloud and Security at Amity University Online (8.84 CGPA, expected August 2026), complementing my NCVT ITI qualification in Computer Operator & Programming Assistant (82.12%).",
      "Alongside front-end development with HTML, CSS, JavaScript, and WordPress (including headless WordPress and API integrations), I hold four Oracle Cloud Infrastructure (OCI) certifications across Foundations, Developer, DevOps, and Multicloud Architecture.",
    ],
    objective:
      "Seeking an entry-level opportunity in Front-End Web Development, Cloud Engineering, or DevOps where I can apply my technical foundation, cloud certifications, and hands-on security pipeline experience.",
    location: "Kolkata, West Bengal, India",
    email: "shamim2707@gmail.com",
    languages: ["English", "Hindi", "Urdu"],
    availability: {
      available: true,
      label: "Open to Frontend, Cloud & DevOps Roles",
    },
    // To use a real photograph, place it in /public/images/profile.jpg and set avatarUrl: "/images/profile.jpg"
    avatarUrl: "",
    resumeUrl: "/Shamim-Akhtar-Resume.pdf",
    resumeFileName: "Shamim-Akhtar-Resume.pdf",
    socials: {
      // Paste your full profile URLs below (e.g., "https://github.com/your-username") to display public profile buttons
      github: "",
      linkedin: "",
    },
  },
  seo: {
    title: "Shamim Akhtar | Front-End Web Developer & Cloud / DevOps Portfolio",
    description:
      "Portfolio of Shamim Akhtar — Front-End Web Developer, BCA in Cloud & Security candidate (8.84 CGPA), Oracle Cloud Certified Developer, DevOps & Multicloud Architect Professional, and TCS iON CAPTCHA Security contributor.",
    keywords: [
      "Shamim Akhtar",
      "Front-End Web Developer",
      "Cloud and Security",
      "Oracle Cloud Infrastructure",
      "OCI DevOps Professional",
      "OCI Developer Professional",
      "WordPress Developer",
      "Kolkata Developer Portfolio",
    ],
  },
  bentoHighlights: [
    {
      id: "oci",
      eyebrow: "Cloud Mastery",
      metric: "4x OCI",
      label: "Oracle Cloud Certified",
      detail:
        "Foundations Associate, Developer Professional, DevOps Professional, and Multicloud Architect Professional.",
      accent: "cyan",
    },
    {
      id: "naukri",
      eyebrow: "National Assessment",
      metric: "97.99%",
      label: "Naukri Campus Young Trunks 2025",
      detail: "Achieved All India Rank 10,269 in September 2025.",
      accent: "purple",
    },
    {
      id: "bca",
      eyebrow: "Academic Focus",
      metric: "8.84 CGPA",
      label: "BCA in Cloud & Security",
      detail: "Amity University Online (Jul 2023 – Aug 2026).",
      accent: "blue",
    },
    {
      id: "tcs",
      eyebrow: "Industry Tenure",
      metric: "3 Months",
      label: "TCS iON Security Project",
      detail:
        "Developed a CAPTCHA service with containerization, Jenkins, and CI/CD pipelines.",
      accent: "purple",
    },
  ],
  specializations: [
    {
      title: "Frontend & WordPress Engineering",
      description:
        "Responsive interfaces using HTML, CSS, JavaScript, WordPress core/custom development, and headless WordPress API integrations.",
    },
    {
      title: "Cloud & Multicloud Architecture",
      description:
        "Experience across Oracle Cloud Infrastructure (OCI), GCP, and AWS including compute, managed databases, object storage, and CDN edge delivery.",
    },
    {
      title: "DevOps, CI/CD & Server Tooling",
      description:
        "Containerization, Jenkins pipelines, LEMP/LAMP Linux administration, DNS/traffic management, and automated deployment workflows.",
    },
    {
      title: "Web Application Security",
      description:
        "Hands-on experience building CAPTCHA verification services to mitigate automated attacks and unauthorized access.",
    },
  ],
  skills: [
    {
      id: "frontend",
      title: "Frontend & Web Development",
      subtitle: "User interfaces, semantic markup, and WordPress ecosystems",
      icon: "code",
      accent: "cyan",
      items: [
        { name: "HTML5", tag: "Core Web" },
        { name: "CSS3", tag: "Styling" },
        { name: "JavaScript", tag: "Interactive UI" },
        { name: "Front-End Web Development", tag: "Responsive" },
        { name: "WordPress Website Development", tag: "CMS" },
        { name: "WordPress Core & Custom Development", tag: "Themes & Logic" },
        { name: "Headless WordPress & API Integrations", tag: "REST / API" },
      ],
    },
    {
      id: "cloud",
      title: "Cloud Computing",
      subtitle: "Multicloud infrastructure, compute, and managed services",
      icon: "cloud",
      accent: "purple",
      items: [
        { name: "Oracle Cloud Infrastructure (OCI)", tag: "4x Certified" },
        { name: "Google Cloud Platform (GCP)", tag: "Cloud" },
        { name: "Amazon Web Services (AWS)", tag: "Cloud" },
        { name: "Enterprise Cloud Hosting & Compute", tag: "Infrastructure" },
        { name: "Static Asset Offloading & Object Storage", tag: "Storage" },
      ],
    },
    {
      id: "devops",
      title: "DevOps & Infrastructure",
      subtitle: "Automation pipelines, containers, Linux stacks, and edge delivery",
      icon: "server",
      accent: "blue",
      items: [
        { name: "CI/CD Pipelines", tag: "Automation" },
        { name: "Jenkins", tag: "Build & Deploy" },
        { name: "Containerization", tag: "Containers" },
        { name: "LEMP / LAMP Stack", tag: "Web Stack" },
        { name: "Linux Administration", tag: "OS & Server" },
        { name: "Content Delivery & Edge Performance", tag: "CDN" },
        { name: "DNS & Traffic Management", tag: "Networking" },
        { name: "Automation & Server Tooling", tag: "Operations" },
      ],
    },
    {
      id: "databases",
      title: "Databases & Performance",
      subtitle: "Relational querying, managed DBs, and caching optimization",
      icon: "database",
      accent: "cyan",
      items: [
        { name: "SQL", tag: "Querying" },
        { name: "Managed Cloud Databases", tag: "Cloud DB" },
        { name: "Performance Optimization", tag: "Speed" },
        { name: "Database Caching", tag: "Caching" },
      ],
    },
    {
      id: "tools",
      title: "Tools & Business Operations",
      subtitle: "Office productivity, CRM platforms, and team enablement",
      icon: "wrench",
      accent: "purple",
      items: [
        { name: "MS Excel", tag: "Spreadsheets" },
        { name: "MS Word", tag: "Documentation" },
        { name: "Salesforce", tag: "CRM" },
        { name: "CRM Systems", tag: "Customer Ops" },
        { name: "Training & Enablement", tag: "Collaboration" },
      ],
    },
  ],
  projects: [
    {
      id: "captcha-security-service",
      title: "Understanding CAPTCHA — Web Security Service",
      subtitle: "Automated Attack Mitigation & User Verification Service",
      category: "Security & DevOps",
      period: "Aug 2025 – Oct 2025",
      organization: "TCS iON",
      description:
        "Developed a CAPTCHA verification service to secure a web-based application against unauthorized access and automated bot attacks during a three-month tenure at TCS iON.",
      problem:
        "Simple web-based applications remain vulnerable to automated bots, brute-force requests, and unauthorized access when endpoints lack human verification.",
      solution:
        "Built and integrated a dedicated CAPTCHA verification service into the application workflow, supported by containerized builds and Jenkins CI/CD pipelines for reliable delivery.",
      outcome:
        "Improved application security and user protection by validating human identity before permitting protected requests.",
      techStack: [
        "Containerization",
        "Jenkins",
        "CI/CD Pipelines",
        "Web Application Security",
        "HTML / CSS / JavaScript",
      ],
      features: [
        "Human identity verification workflow protecting application entry points",
        "Defense against unauthorized access and automated bot requests",
        "Containerized service packaging for consistent environment execution",
        "Automated build and deployment workflows configured with Jenkins pipelines",
      ],
      screenshotLabel: "Architecture Preview — CAPTCHA Verification & CI/CD Flow",
      // Add valid URLs below when repository or live deployment is public
      githubUrl: "",
      liveUrl: "",
    },
  ],
  experience: [
    {
      id: "tcs-ion",
      role: "Web Security & DevOps Project Contributor",
      company: "TCS iON",
      type: "3-Month Tenure",
      duration: "Aug 2025 – Oct 2025",
      location: "Kolkata, India",
      summary:
        "Contributed to the design and delivery of a CAPTCHA service to protect a web-based application, working across application security and CI/CD automation in collaboration with the team.",
      responsibilities: [
        "Contributed to the development of a CAPTCHA service that verifies user identity on a web-based application.",
        "Addressed unauthorized access and automated attack risks through structured verification checks.",
        "Worked with containerization, Jenkins, and delivery pipelines to support consistent builds and security enhancements.",
      ],
      achievements: [
        "Successfully delivered the CAPTCHA verification service within the three-month tenure, strengthening overall application protection.",
      ],
      technologies: [
        "CAPTCHA Verification",
        "Containerization",
        "Jenkins",
        "CI/CD Pipelines",
        "Web Security",
      ],
    },
  ],
  education: [
    {
      id: "bca",
      degree: "Bachelor of Computer Applications (BCA) in Cloud and Security",
      institution: "Amity University Online",
      period: "Jul 2023 – Aug 2026",
      grade: "8.84 CGPA",
      highlights: [
        "Specialized curriculum in Cloud Infrastructure, Application Security, and DevOps practices.",
        "Complemented coursework with four Oracle Cloud Infrastructure (OCI) professional and associate certifications.",
      ],
    },
    {
      id: "iti-copa",
      degree: "ITI COPA — Computer Operator & Programming Assistant",
      institution: "National Council for Vocational Training (NCVT)",
      period: "2023",
      grade: "82.12% (493 / 600)",
      highlights: [
        "Practical training in web fundamentals (HTML, CSS, JavaScript), SQL, and office productivity software.",
      ],
    },
    {
      id: "ba",
      degree: "Bachelor of Arts (B.A.) in General",
      institution: "Maulana Azad National Urdu University",
      period: "2021",
      grade: "62.62%",
      highlights: ["Completed undergraduate degree with strong communication skills across English, Hindi, and Urdu."],
    },
    {
      id: "hs",
      degree: "Higher Secondary (12th) in Science",
      institution: "West Bengal Council of Higher Secondary Education",
      period: "2014",
      grade: "42.40%",
      highlights: ["Science stream foundation prior to higher education in technology and computing."],
    },
    {
      id: "matric",
      degree: "Matriculation (10th)",
      institution: "West Bengal Board of Secondary Education",
      period: "2010",
      grade: "48.63%",
      highlights: ["Secondary education completion under WBBSE."],
    },
  ],
  certifications: [
    {
      id: "oci-multicloud",
      title: "Certified Multicloud Architect Professional",
      issuer: "Oracle",
      date: "2025",
      type: "certification",
      badge: "OCI 2025 Professional",
      summary:
        "Validates proficiency in designing, creating, and deploying Oracle Cloud Infrastructure (OCI) multicloud solutions across integrated cloud providers.",
      credentialUrl: "",
    },
    {
      id: "oci-devops",
      title: "Oracle Cloud Certified DevOps Professional",
      issuer: "Oracle",
      date: "2025",
      type: "certification",
      badge: "OCI DevOps",
      summary:
        "Covers core DevOps principles on OCI including automated application development, testing, security practices, and deployment pipelines.",
      credentialUrl: "",
    },
    {
      id: "oci-developer",
      title: "Oracle Cloud Certified Developer Professional",
      issuer: "Oracle",
      date: "2025",
      type: "certification",
      badge: "OCI 2025 Developer",
      summary:
        "Focuses on cloud-native application development using microservices, containerization, serverless offerings, testing, security, and observability services.",
      credentialUrl: "",
    },
    {
      id: "oci-foundations",
      title: "Oracle Cloud Certified Foundations Associate",
      issuer: "Oracle",
      date: "2025",
      type: "certification",
      badge: "OCI Foundations",
      summary:
        "Demonstrates foundational knowledge of public cloud concepts and core Oracle Cloud Infrastructure (OCI) services.",
      credentialUrl: "",
    },
    {
      id: "copa-iti",
      title: "Computer Operator & Programming Assistant (COPA ITI)",
      issuer: "NCVT",
      date: "2023",
      type: "certification",
      badge: "82.12% (493/600)",
      summary:
        "National trade certification covering computer operations, front-end web authoring, database querying with SQL, and office tooling.",
      credentialUrl: "",
    },
    {
      id: "naukri-young-trunks",
      title: "Naukri Campus Young Trunks 2025",
      issuer: "Naukri.com",
      date: "Sep 2025",
      type: "achievement",
      badge: "97.99% · AIR 10,269",
      summary:
        "Scored 97.99% and achieved All India Rank 10,269 in the Naukri Campus Young Trunks 2025 national assessment.",
      credentialUrl: "",
    },
  ],
};
