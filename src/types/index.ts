import { IconType } from "react-icons";

export type SocialLink = {
  icon: IconType;
  href: string;
  label: string;
};

export type TechStack = {
  icon: IconType;
  name: string;
  color: string;
};

export type SkillCategory = {
  icon: IconType;
  title: string;
  skills: string[];
  color: string;
};

export type ContactInfo = {
  icon: IconType;
  title: string;
  value: string;
  href: string;
};

export type Project = {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  imageUrl: string;
  liveDemoUrl: string;
  sourceCodeUrl: string;
  features: string[];
  category: string;
};
