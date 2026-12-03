import {
  Shield, Radar, Activity, Search, Bug, Network, FileSearch, LifeBuoy, AlertTriangle,
} from "lucide-react";

export const profile = {
  name: "Harish Dange",
  roles: ["Cybersecurity Enthusiast", "SOC Analyst", "Incident Analyst", "Frontend Developer"],
  tagline:
    "Passionate about Cybersecurity, Threat Detection, Incident Analysis and Building Secure Web Applications.",
  // TODO: replace with your real email address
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
  "I'm a B.Tech Computer Science and Engineering student interested in Cybersecurity, SOC Operations, Incident Analysis, Threat Detection and Frontend Development.",
  "I enjoy understanding how security threats work, analysing incidents to see what happened and why, and building web applications that are designed with security in mind.",
  "Right now I'm building my foundation in security monitoring and incident response while continuing to grow as a frontend developer.",
];

export const aboutFocus = [
  { icon: Radar, title: "Threat detection", text: "Learning how suspicious activity is spotted and triaged." },
  { icon: FileSearch, title: "Incident analysis", text: "Practising how to read evidence and trace what happened." },
  { icon: Shield, title: "Secure web apps", text: "Building interfaces with security as part of the design." },
];

export const cyberSkills = [
  { icon: Shield, title: "Cybersecurity Fundamentals", text: "Core concepts: the CIA triad, common threats, attacks and defences." },
  { icon: Radar, title: "SOC Operations Fundamentals", text: "How a Security Operations Center works, its roles and workflows." },
  { icon: Activity, title: "Security Monitoring", text: "Understanding alerts, events and what normal activity looks like." },
  { icon: AlertTriangle, title: "Incident Detection and Analysis", text: "Learning to identify, scope and investigate security incidents." },
  { icon: Bug, title: "Threat Analysis", text: "Studying attacker behaviour, techniques and indicators." },
  { icon: Search, title: "Vulnerability Assessment Fundamentals", text: "Learning how weaknesses are found, rated and reported." },
  { icon: Network, title: "Network Security", text: "Protocols, traffic, firewalls and how networks are defended." },
  { icon: FileSearch, title: "Log Analysis Fundamentals", text: "Reading system and network logs to find useful signals." },
  { icon: LifeBuoy, title: "Security Incident Response Fundamentals", text: "The stages of response: contain, eradicate, recover, review." },
];

export const techSkills = [
  { group: "Programming", items: ["C", "Java", "Python"] },
  { group: "Web development", items: ["HTML5", "CSS3", "JavaScript", "React.js", "Node.js", "Express.js", "Bootstrap"] },
  { group: "Database", items: ["MySQL", "MongoDB"] },
  { group: "Core concepts", items: ["Data Structures and Algorithms", "Database Management", "Computer Networks"] },
];

export const projects = [
  {
    title: "VoteX – Secure Voting System with Face Recognition",
    role: "Frontend Developer",
    tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5", "Flask", "SQLite"],
    features: ["Voter registration and login", "Voting dashboard", "Webcam face capture", "Secure voting workflow"],
    github: null, // add the repository URL here when it is public, e.g. "https://github.com/harishdange80/votex"
  },
  {
    title: "SecureXon – AI Powered Cybersecurity Platform",
    role: "Frontend Developer",
    tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Flask (Jinja2)"],
    features: ["Web security toolkit", "Security dashboard", "Scanning interface", "Responsive UI and dynamic interactions"],
    github: null, // add the repository URL here when it is public
  },
];

export const experience = [
  {
    company: "Brainwave Matrix Solutions",
    position: "Web Development Intern",
    duration: "February 2025 – March 2025",
    text: "Frontend web development internship.",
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


