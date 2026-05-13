import type { IconType } from "react-icons";
import { AiFillGithub } from "react-icons/ai";
import {
  SiAmazon,
  SiBootstrap,
  SiC,
  SiCplusplus,
  SiCss3,
  SiDart,
  SiExpress,
  SiFlutter,
  SiGit,
  SiGithubcopilot,
  SiGraphql,
  SiHtml5,
  SiIntellijidea,
  SiJavascript,
  SiJquery,
  SiJson,
  SiKubernetes,
  SiMysql,
  SiNestjs,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPostman,
  SiPython,
  SiReact,
  SiRedux,
  SiShadcnui,
  SiTailwindcss,
  SiTerraform,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";

export interface Skill {
  id: string;
  icon: IconType;
  name: string;
}

export interface SkillGroup {
  title: string;
  items: Skill[];
}

export const SKILLS_LIST: SkillGroup[] = [
  {
    title: "Programming Languages",
    items: [
      { id: "pl-7", icon: SiJavascript, name: "JavaScript" },
      { id: "pl-8", icon: SiTypescript, name: "TypeScript" },
      { id: "pl-2", icon: SiPython, name: "Python" },
      { id: "pl-5", icon: SiHtml5, name: "HTML" },
      { id: "pl-6", icon: SiCss3, name: "CSS" },
      { id: "pl-9", icon: SiJson, name: "JSON" },
      { id: "pl-10", icon: SiTerraform, name: "Terraform" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    items: [
      { id: "fl-1", icon: SiReact, name: "React" },
      { id: "fl-2", icon: SiNextdotjs, name: "Next.js" },
      { id: "fl-3", icon: SiNodedotjs, name: "Node.js" },
      { id: "fl-4", icon: SiNestjs, name: "NestJS" },
      { id: "fl-5", icon: SiRedux, name: "Redux" },
      { id: "fl-7", icon: SiTailwindcss, name: "Tailwind CSS" },
      { id: "fl-8", icon: SiShadcnui, name: "Shadcn/UI" },
      { id: "fl-9", icon: SiExpress, name: "Express" },
    ],
  },
  {
    title: "Tools",
    items: [
      { id: "t-1", icon: SiMysql, name: "MySQL" },
      { id: "t-2", icon: VscCode, name: "VS Code" },
      { id: "t-3", icon: SiGit, name: "Git" },
      { id: "t-4", icon: AiFillGithub, name: "GitHub" },
      { id: "t-5", icon: SiNetlify, name: "Netlify" },
      { id: "t-6", icon: SiVite, name: "Vite" },
      { id: "t-7", icon: SiIntellijidea, name: "IntelliJ" },
      { id: "t-8", icon: SiPostman, name: "Postman" },
      { id: "t-9", icon: SiAmazon, name: "AWS" },
      { id: "t-10", icon: SiGithubcopilot, name: "GitHub Copilot" },
    ],
  },
];
