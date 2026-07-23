import { Project, Education, SkillGroup, Service, Certification } from "./types";
import resumePdf from "./CV/Resume.pdf";

export const personalDetails = {
  name: "Sahul",
  fullName: "Sahul Hameed",
  role: "Software Engineer & Freelancer",
  tagline: "Building high-performance APIs, AI accelerators, and pixel-perfect full-stack systems.",
  bio: "I'm a passionate Computer Science Engineering student and freelancer currently pursuing my B.E at Sri Krishna College of Technology, Coimbatore. My focus lies in architecting low-latency backends, building intuitive AI-powered applications, and designing fast web ecosystems.",
  aboutDetailed: [
    "My journey in technology began during high school at SMBM National Public School, where I built a strong foundation in Mathematics and Computer Science. This analytical curiosity led me to pursue a Computer Science Engineering degree, where I've spent my time mastering multi-paradigm programming and full-stack architecture.",
    "As a active developer and freelancer, I bridge the gap between robust system engineering (Spring Boot, Fastify, Redis) and fluid frontend experiences (React, Next.js, Tailwind). I'm particularly interested in low-latency systems, database optimization, and implementing AI integrations that solve real-world problems."
  ],
  email: "b.sahulhameed1@gmail.com",
  location: "Coimbatore, Tamil Nadu",
  github: "https://github.com/sahulhustles",
  linkedin: "https://www.linkedin.com/in/sahul-hameed-83b2a3293a",
  resumeUrl: resumePdf,
};

export const skillsData: SkillGroup[] = [
  {
    category: "Programming Languages",
    items: ["Java", "JavaScript", "Python", "SQL", "C++"],
    iconName: "Code2"
  },
  {
    category: "Web & Frameworks",
    items: ["React.js", "Next.js", "Spring Boot", "Fastify", "Streamlit", "Node.js", "HTML5", "CSS3 / Tailwind"],
    iconName: "Layers"
  },
  {
    category: "Databases & Caching",
    items: ["Redis", "PostgreSQL", "Supabase", "Firebase", "MongoDB", "MySQL"],
    iconName: "Database"
  },
  {
    category: "Tools & Infrastructure",
    items: ["Docker", "AWS", "Git", "REST APIs", "Maven", "Postman", "Nginx"],
    iconName: "Cpu"
  }
];

export const educationData: Education[] = [
  {
    period: "2023 - Present",
    degree: "B.E. Computer Science & Engineering",
    school: "Sri Krishna College of Technology",
    location: "Coimbatore, India",
    detail: "Currently pursuing undergraduate degree focusing on software engineering, database design, advanced algorithms, and full-stack architectures.",
    highlights: ["Active participant in technical symposiums", "Consistent performance in core computer science tracks", "Built active college collaboration micro-services"]
  },
  {
    period: "2020 - 2023",
    degree: "Higher Secondary Education (Grade 12)",
    school: "SMBM National Public School",
    location: "Dindigul, India",
    detail: "Graduated with 76.8% aggregate score with standard focus in Advanced Mathematics, Physics, and Computer Science.",
    highlights: ["Top scores in Computer Science projects", "Organized high school tech clubs"]
  }
];

export const projectsData: Project[] = [
  {
    id: "cacheflow",
    title: "CacheFlow – API Caching & Analytics Engine",
    description: "Low-latency API caching middleware designed with Fastify and Node.js, integrating Redis to cut repetitive request latencies by over 90%. Includes an live analytics & observability dashboard.",
    longDescription: "CacheFlow is a high-performance system engineering project built to address API bottlenecking. By leveraging Redis memory structures, CacheFlow intercepts incoming HTTP requests, analyzes their query footprints, and serves cached responses efficiently. It features a fully-realized JSON documentation interface and a dark-themed real-time metrics monitoring client reporting hit distributions and memory health.",
    category: "System Design & Backend",
    technologies: ["Node.js", "Fastify", "Redis", "Tailwind CSS", "Recharts"],
    githubUrl: "https://github.com/sahulhustles/cacheflow",
    liveUrl: "https://cacheflow-engine.onrender.com/docs",
    isFeatured: true,
    metrics: [
      { label: "Latency Reduction", value: "> 90%" },
      { label: "Request Cache Hits", value: "Sub-3ms" },
      { label: "Active Connections", value: "10k+ / sec" }
    ],
    screenshotType: "cacheflow"
  },
  {
    id: "ai-generator",
    title: "AI Business Plan Generator",
    description: "An AI-powered application built in Streamlit and Python using the Google Gemini / Grok API to draft, edit, and complete business proposals from structured customer briefs.",
    longDescription: "The AI Business Plan Generator facilitates rapid prototyping of commercial ideas. By providing simple details like Target Industry, Budget, Brand Name, and Business Scope, users receive highly specialized financial plans, competitive threat analysis, and go-to-market strategies. The app offers real-time styling of markdown segments and direct export of files in .docx and .pdf formats.",
    category: "Artificial Intelligence",
    technologies: ["Streamlit", "Python", "Gemini API", "Grok API", "WeasyPrint"],
    githubUrl: "https://github.com/sahulhustles/ai-business-plan",
    liveUrl: "https://aibusinessplangenerator.streamlit.app/",
    isFeatured: true,
    metrics: [
      { label: "Plan Generation", value: "< 15 seconds" },
      { label: "Export Formats", value: "PDF / DOCX" },
      { label: "Feature Scope", value: "Financial Projections" }
    ],
    screenshotType: "aiplan"
  },
  {
    id: "attendance-system",
    title: "Employee Attendance & CRUD System",
    description: "Corporate workforce management REST API built with Java & Spring Boot, offering full employee record lifecycle handling, attendance tracking logging, and analytics summaries.",
    longDescription: "This enterprise application handles essential daily employee operations. Developed with robust Spring MVC architecture, it provides deep REST query compliance, custom validation protocols, and structured endpoints for check-ins, check-outs, and monthly summary metrics. Includes a professional, responsive React client to add new employees, toggle check-ins, and produce monthly presence reports.",
    category: "Full-Stack Development",
    technologies: ["Java", "Spring Boot", "React", "MySQL", "REST API"],
    githubUrl: "https://github.com/sahulhustles/spring-attendance",
    liveUrl: "https://github.com/sahulhustles/spring-attendance",
    isFeatured: false,
    metrics: [
      { label: "System Response", value: "Under 20ms" },
      { label: "API Standard", value: "HATEOAS / REST" },
      { label: "Query Speed", value: "Optimized MySQL Spans" }
    ],
    screenshotType: "attendance"
  }
];

export const servicesData: Service[] = [
  {
    title: "Website Development",
    description: "I design and develop fast, responsive, and user-friendly websites tailored to your business goals. From landing pages and portfolios to enterprise business systems, I craft lightweight, interactive designs.",
    offers: [
      "Custom Website Development (React / Next.js)",
      "High-Performance Landing Pages",
      "Interactive Developer Portfolios",
      "E-Commerce Store Systems & Integrations",
      "Performance & SEO Page Optimization",
      "Long-term Maintenance & Server Upkeep"
    ],
    iconName: "Globe",
    redirectUrl: "https://freelanceenquiry.vercel.app/portfolio-website"
  },
  {
    title: "SEO Content Writing",
    description: "I create high-quality, search-engine-optimized content that helps businesses improve visibility, attract organic traffic, and deeply engage their target audience. Content is engineered for both algorithms and readers.",
    offers: [
      "Technical & SEO Blog Articles",
      "Product Descriptions & Technical Audits",
      "Landing Page Copywriting",
      "Comprehensive Keyword Research",
      "Clear & Convincing Call-To-Action (CTA) Copy"
    ],
    iconName: "PenTool",
    redirectUrl: "https://freelanceenquiry.vercel.app/seo-content-writing"
  },
  {
    title: "Resume Writing",
    description: "Professional resume writing services — ATS-friendly formats designed to help you stand out from the competition and land more interviews.",
    offers: [
      "ATS Friendly Formats",
      "Professional & Clean Layout",
      "Multiple Design Options",
      "Quick & Timely Delivery"
    ],
    iconName: "FileText",
    redirectUrl: "https://freelanceenquiry.vercel.app/resume-writing"
  },
  {
    title: "Development (Project Helps)",
    description: "All Types of college projects, mini projects, bug fixes, and deployment delivered on time with complete source code and documentation.",
    offers: [
      "Mini & College Projects",
      "Bug Fixing & Debugging",
      "Deployment Help",
      "Hourly or Fixed Rate Options"
    ],
    iconName: "Code2",
    redirectUrl: "https://freelanceenquiry.vercel.app/web-development"
  }
];

export const certificationsPortalUrl = "https://sahulhustles.github.io/sahul-s-certifications/";

export const certificationsData: Certification[] = [
  {
    title: "Full-Stack Software Engineering & Java Architecture",
    issuer: "Technical Certification Vault",
    category: "Full-Stack & Backend",
    skills: ["Java", "Spring Boot", "REST APIs", "SQL"],
    credentialUrl: "https://sahulhustles.github.io/sahul-s-certifications/",
    badgeType: "red"
  },
  {
    title: "Low-Latency Systems & Redis Cache Engineering",
    issuer: "Backend Performance Institute",
    category: "System Design",
    skills: ["Fastify", "Redis", "Node.js", "Performance"],
    credentialUrl: "https://sahulhustles.github.io/sahul-s-certifications/",
    badgeType: "gold"
  },
  {
    title: "Python AI & LLM Application Accelerators",
    issuer: "Applied AI Credentials",
    category: "Artificial Intelligence",
    skills: ["Python", "Streamlit", "Gemini API", "NLP"],
    credentialUrl: "https://sahulhustles.github.io/sahul-s-certifications/",
    badgeType: "standard"
  },
  {
    title: "Modern React.js & Responsive Web Architecture",
    issuer: "Frontend Developer Ecosystem",
    category: "Frontend Development",
    skills: ["React 19", "Next.js", "Tailwind CSS", "TypeScript"],
    credentialUrl: "https://sahulhustles.github.io/sahul-s-certifications/",
    badgeType: "standard"
  }
];
