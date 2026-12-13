import {
  Shield, Radar, Activity, Search, Bug, Network, FileSearch, LifeBuoy, AlertTriangle,
} from "lucide-react";

export const profile = {
  name: "Harish Dange",
  roles: ["Cybersecurity Intern", "Digital Forensics Learner", "B.Tech CSE Student"],
  tagline:
    "Cybersecurity intern at Cyber Police, Nagpur, building practical experience in case-study handling and digital-evidence workflows.",
  email: "harishdange80@gmail.com",
  linkedin: "https://www.linkedin.com/in/harish-dange-333211350/",
  github: "https://github.com/harishdange80",
  photo: "/harish.jpg",
  resume: "/Harish_Dange_Resume.pdf",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "cybersecurity", label: "Cybersecurity" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const aboutText = [
  "I'm a B.Tech Computer Science and Engineering student and cybersecurity intern with Cyber Police, Nagpur.",
  "My current exposure includes case-study handling and digital-evidence workflows involving write blockers and Cellebrite tools.",
  "I'm building a foundation in security operations, incident response, threat analysis, and digital forensics.",
];

export const aboutFocus = [
  { icon: Radar, title: "Threat detection", text: "Building knowledge of how suspicious activity is spotted and triaged." },
  { icon: FileSearch, title: "Digital forensics", text: "Learning evidence-handling workflows and documenting case studies." },
  { icon: Shield, title: "Security operations", text: "Developing a foundation in monitoring and incident response." },
];

export const cyberSkills = [
  { icon: Shield, title: "Cybersecurity Fundamentals", text: "Core concepts: the CIA triad, common threats, attacks and defences." },
  { icon: Radar, title: "SOC Operations Fundamentals", text: "Learning security operations roles, alert triage, and workflows." },
  { icon: Activity, title: "Security Monitoring", text: "Understanding alerts, events, and what normal activity looks like." },
  { icon: AlertTriangle, title: "Incident Analysis", text: "Building skills to identify, scope, and document incidents." },
  { icon: Bug, title: "Threat Analysis", text: "Studying attacker behaviour, techniques, and indicators." },
  { icon: Search, title: "Vulnerability Assessment Fundamentals", text: "Learning how weaknesses are found, rated, and reported." },
  { icon: Network, title: "Network Security", text: "Protocols, traffic, firewalls, and network defence concepts." },
  { icon: FileSearch, title: "Digital Forensics", text: "Case-study handling and exposure to digital-evidence workflows." },
  { icon: LifeBuoy, title: "Incident Response Fundamentals", text: "Learning the stages of response: contain, eradicate, recover, review." },
];

export const techSkills = [
  { group: "Programming", items: ["C", "Java", "Python"] },
  { group: "Web development", items: ["HTML5", "CSS3", "JavaScript", "React.js", "Node.js", "Express.js", "Bootstrap"] },
  { group: "Database", items: ["MySQL", "MongoDB"] },
  { group: "Core concepts", items: ["Data Structures and Algorithms", "Database Management", "Computer Networks"] },
];

export const projects = [
  {
    title: "SecureXon – AI-Powered Cybersecurity Toolkit",
    role: "Final Year Project · Frontend Developer",
    tech: ["Python", "Flask", "JavaScript", "HTML5", "CSS3", "SQLite", "Google Gemini API"],
    features: [
      "Cybersecurity toolkit for reconnaissance and vulnerability assessment, including DNS lookup, port scanning, security-header checks, and technology fingerprinting",
      "AI-powered SOC Analyst that summarizes scan findings and provides remediation guidance",
      "Secure user authentication, scan history, and downloadable PDF/JSON reports",
    ],
    github: "https://github.com/harishdange80/Final-Year-Project/tree/main/SecureXon",
  },
  {
    title: "VoteX – Educational Voting App Prototype",
    role: "Student project",
    tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5", "Flask", "SQLite"],
    features: [
      "Voter registration and login workflow",
      "Webcam face-capture flow for learning purposes",
      "Educational prototype only; not suitable for real elections",
    ],
    github: "https://github.com/harishdange80/votex",
  },
];

export const experience = [
  {
    company: "Cyber Police, Nagpur",
    position: "Cybersecurity Intern (Paid Internship)",
    duration: "October – Present",
    text: "Handling case studies and gaining exposure to digital-evidence workflows, write blockers, and Cellebrite tools.",
  },
  {
    company: "Brainwave Matrix Solutions",
    position: "Web Development Intern",
    duration: "February 2025 – March 2025",
    text: "Completed a frontend web-development internship.",
  },
];

export const education = [
  {
    title: "B.Tech Computer Science and Engineering",
    place: "Guru Nanak Institute of Engineering and Technology",
    period: "2023–2027",
  },
  { title: "12th", place: "Score: 73.33%", period: "" },
  { title: "10th", place: "Score: 80.20%", period: "" },
];

export const certifications = [
  { title: "Full Stack Web Development", issuer: "Apna College" },
  { title: "Java with DSA", issuer: "Apna College" },
];
