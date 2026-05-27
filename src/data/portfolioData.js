// All portfolio data centralized here for easy updates
// Edit this file to update your portfolio content

export const personalInfo = {
  name: "Bijoy Mathew George",
  firstName: "Bijoy",
  initials: "BG",
  roles: [
    "Software Engineer",
    "Cybersecurity Enthusiast",
    "Full-Stack Developer",
  ],
  email: "bijoymathewg@gmail.com",
  phone: "+91 7306902171",
  github: "https://github.com/bijoymg2023",
  linkedin: "https://linkedin.com/in/bijoymg03",
  location: "India",
};

export const aboutText = `Final-year Computer Science student with knowledge of networking, operating systems, and secure application development. Proficient in Python and Linux, with growing interest in cybersecurity and system-oriented problem solving. Seeking an entry-level Software Engineer role to apply my programming knowledge and contribute to building reliable and well-structured software solutions within a collaborative team environment.`;

export const stats = [
  { label: "Projects Built", value: 4, suffix: "+" },
  { label: "Current CGPA", value: 7.55, suffix: "", decimals: 2 },
  { label: "Certifications", value: 3, suffix: "+" },
];

export const education = [
  {
    id: "btech",
    title: "B.Tech: Computer Science and Engineering",
    organization: "Saintgits College of Engineering",
    period: "2022 – 2026 (Present)",
    icon: "GraduationCap",
    details: [
      "CGPA: 7.55 (Current)",
      "Relevant Coursework: Data Structures, Algorithms, Operating Systems, DBMS, Computer Networks, OOP",
      "Member of Cyber Security Club (2024)",
    ],
  },
  {
    id: "hsc",
    title: "Higher Secondary Certificate: Science Stream",
    organization: "Gulf Indian School, Kuwait",
    period: "Graduated: 2022",
    icon: "School",
    details: [
      "Final Grade: 91.4%",
      "Member of Student Council (2022)",
    ],
  },
];

export const experience = [
  {
    id: "scope-india",
    title: "Industrial Training",
    organization: "Scope India & Suffix E Solutions Pvt Ltd",
    period: "24 – 30 June 2025",
    icon: "Briefcase",
    type: "Networking Training • Onsite",
    details: [
      "Acquired practical knowledge of networking fundamentals and CCNA concepts",
      "Participated in mentorship sessions with a senior network and cloud engineer",
      "Observed and documented real-world infrastructure and deployment processes",
    ],
  },
];

export const projects = [
  {
    id: "resofly",
    title: "RESOFLY",
    subtitle: "For Search And Rescue",
    techStack: ["IoT", "Raspberry Pi", "React", "TypeScript", "FastAPI", "OpenCV", "WebSockets", "Leaflet.js", "SQLite"],
    period: "July 2025 – March 2026",
    featured: true,
    description: "A drone-mounted thermal imaging system for real-time human detection in Search and Rescue operations.",
    details: [
      "Built a drone-mounted thermal imaging system on Raspberry Pi 4 for real-time human detection using OpenCV and WebSocket-based live alerts",
      "Developed a React/TypeScript + FastAPI dashboard with live thermal/RGB streams, GPS incident mapping, and Wi-Fi/Bluetooth signal scanning",
      "Engineered a responsive, mobile-first PWA tailored for field operators, ensuring cross-device accessibility and low-latency situational awareness",
      "Designed an edge-computing architecture operating entirely on local networks without cloud dependency",
    ],
    tools: "Waveshare Thermal Camera, Raspberry Pi 4, OpenCV, FastAPI, React, TypeScript, WebSockets, Leaflet.js, SQLite",
    github: "https://github.com/bijoymg2023",
  },
  {
    id: "rosetta-code",
    title: "ROSETTA CODE",
    subtitle: "AI-Powered Code Translation",
    techStack: ["Node.js", "Express.js", "Google Gemini API", "REST APIs", "Tailwind CSS"],
    period: "Jan 2025 – Mar 2025",
    featured: false,
    description: "A full-stack AI-powered code translation application enabling conversion between programming languages.",
    details: [
      "Engineered a full-stack AI-powered code translation app enabling conversion between Python and Java using Google Gemini API",
      "Designed and implemented a RESTful backend using Node.js and Express.js with structured request handling",
      "Built a responsive front-end with dynamic user interaction and formatted output rendering",
      "Implemented secure environment variable management for API key protection",
    ],
    github: "https://github.com/bijoymg2023",
  },
  {
    id: "file-integrity-monitor",
    title: "File Integrity Monitor",
    subtitle: "Zero-Knowledge Web App",
    techStack: ["JavaScript", "HTML5 WebCrypto", "CSS", "File System Access API", "SHA-256"],
    period: "March 2026",
    featured: false,
    description: "A serverless cybersecurity application to detect unauthorized directory modifications using in-browser cryptographic hashing.",
    details: [
      "Engineered a serverless app to detect unauthorized directory modifications using in-browser SHA-256 hashing",
      "Implemented a Zero-Knowledge architecture using HTML5 File System Access API",
      "Designed a custom in-memory diffing engine for real-time file state changes",
      "Built a responsive glassmorphism-themed UI with real-time alert feeds",
    ],
    github: "https://github.com/bijoymg2023",
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    subtitle: "Full-Stack Web App",
    techStack: ["Flask", "Python", "MySQL", "HTML", "CSS", "Jinja2", "Flask-Bcrypt"],
    period: "March 2024 – April 2024",
    featured: false,
    description: "A multi-user expense tracking application with secure authentication and session management.",
    details: [
      "Developed a multi-user expense tracking app with secure authentication and session management",
      "Implemented secure authentication with Flask-Bcrypt and session handling",
      "Designed frontend using HTML, CSS, Jinja2; integrated personalized dashboards",
      "Designed relational database schema to manage structured financial records",
    ],
    github: "https://github.com/bijoymg2023",
  },
];

export const skills = [
  {
    category: "Cybersecurity",
    icon: "Shield",
    items: [
      { name: "SOC Fundamentals", level: 75 },
      { name: "Incident Response", level: 70 },
      { name: "Log Analysis", level: 70 },
      { name: "IAM Basics", level: 65 },
    ],
  },
  {
    category: "Systems & Networking",
    icon: "Network",
    items: [
      { name: "Linux Fundamentals", level: 80 },
      { name: "TCP/IP", level: 75 },
      { name: "DNS", level: 70 },
      { name: "Firewalls", level: 65 },
    ],
  },
  {
    category: "Programming",
    icon: "Code",
    items: [
      { name: "Python", level: 85 },
      { name: "C", level: 70 },
      { name: "JavaScript", level: 80 },
      { name: "TypeScript", level: 65 },
    ],
  },
  {
    category: "Web & Database",
    icon: "Globe",
    items: [
      { name: "HTML/CSS", level: 85 },
      { name: "React", level: 75 },
      { name: "Node.js", level: 70 },
      { name: "MySQL", level: 70 },
    ],
  },
  {
    category: "Tools & Concepts",
    icon: "Wrench",
    items: [
      { name: "Git/GitHub", level: 80 },
      { name: "SIEM Concepts", level: 65 },
      { name: "REST APIs", level: 75 },
      { name: "IoT/Embedded", level: 70 },
    ],
  },
];

export const certifications = [
  {
    title: "Google Cybersecurity Professional Certificate",
    issuer: "Google / Coursera",
    icon: "Award",
  },
  {
    title: "Tata Cybersecurity Security Analyst Job Simulation",
    issuer: "Forage",
    period: "June 2025",
    icon: "ShieldCheck",
  },
  {
    title: "Ethical Hacking Workshop",
    issuer: "RedTeam Hacker Academy",
    icon: "Bug",
  },
];
