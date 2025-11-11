import { SocialLink, TechStack, SkillCategory, ContactInfo } from "@/types";
import { Icons } from "./icons";

export const socialLinks: SocialLink[] = [
  {
    icon: Icons.FaGithub,
    href: "https://github.com/ReykaMR",
    label: "GitHub",
  },
  {
    icon: Icons.FaLinkedin,
    href: "https://www.linkedin.com/in/reyka-mochammad-raihan",
    label: "LinkedIn",
  },
  {
    icon: Icons.FaEnvelope,
    href: "mailto:reykamr50@gmail.com",
    label: "Email",
  },
];

export const techStack: TechStack[] = [
  {
    icon: Icons.SiReact,
    name: "React",
    color: "text-blue-400",
  },
  {
    icon: Icons.SiExpress,
    name: "Express.js",
    color: "text-gray-400",
  },
  {
    icon: Icons.SiNodedotjs,
    name: "Node.js",
    color: "text-green-500",
  },
  {
    icon: Icons.SiMysql,
    name: "MySQL",
    color: "text-blue-400",
  },
  {
    icon: Icons.SiCodeigniter,
    name: "CodeIgniter",
    color: "text-orange-600",
  },
  {
    icon: Icons.SiPhp,
    name: "PHP Native",
    color: "text-purple-400",
  },
  {
    icon: Icons.SiTailwindcss,
    name: "Tailwind CSS",
    color: "text-cyan-400",
  },
  {
    icon: Icons.SiBootstrap,
    name: "Bootstrap",
    color: "text-purple-500",
  },
  
];

export const skillCategories: SkillCategory[] = [
  {
    icon: Icons.FaCode,
    title: "Frontend",
    skills: [
      "React",
      "Tailwind CSS",
      "Bootstrap",
      "Javascript",
      "HTML5/CSS3",
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Icons.FaServer,
    title: "Backend",
    skills: [
      "Node.js",
      "Express",
      "MySQL",
      "REST API",
      "PHP Native",
      "Codeigniter",
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Icons.FaMobile,
    title: "Mobile",
    skills: ["Android Studio", "Responsive Design"],
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Icons.FaTools,
    title: "Tools",
    skills: ["Git", "Github", "Postman", "Docker", "VS Code", "Figma"],
    color: "from-orange-500 to-red-500",
  },
];

export const contactInfo: ContactInfo[] = [
  {
    icon: Icons.FaEnvelope,
    title: "Email",
    value: "reykamr50@gmail.com",
    href: "mailto:reykamr50@gmail.com",
  },
  {
    icon: Icons.FaLinkedin,
    title: "LinkedIn",
    value: "Reyka Mochammad Raihan",
    href: "https://linkedin.com/in/reyka-mochammad-raihan",
  },
  {
    icon: Icons.FaGithub,
    title: "GitHub",
    value: "@ReykaMR",
    href: "https://github.com/ReykaMR",
  },
];

export const navigationItems = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Contact",
];
