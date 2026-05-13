import type { IconType } from "react-icons";
import {
  SiAmazon,
  SiAngular,
  SiAntdesign,
  SiDocker,
  SiGit,
  SiMongodb,
  SiMui,
  SiMysql,
  SiNestjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiSwift,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

import pwc from "@/assets/images/Experience/pwc.png";
import sm from "@/assets/images/Experience/sm.png";
import nevriologo from "@/assets/images/Experience/image.png";
import trinit from "@/assets/images/Experience/TriNit.jfif";
import mrikallogo from "@/assets/images/Experience/mrikallogo.png";

export interface TechItem {
  id: string;
  icon: IconType;
  name: string;
}

export interface Position {
  title: string;
  duration: string;
  content?: { text: string; link?: string; tech?: TechItem[] }[];
}

export interface Experience {
  organisation: string;
  logo: string;
  link: string;
  positions: Position[];
}

export const EXPERIENCES: Experience[] = [
  {
    organisation: "PwC India",
    logo: pwc,
    link: "https://www.pwc.in/",
    positions: [
      {
        title: "Senior Associate",
        duration: "Nov 2024 — Present",
        content: [
          {
            text: "Creating AI Solutions for enterprise level applications for one of the largest pharmaceutical companies in the world.",
            tech: [
              { id: "nt-1", icon: SiNodedotjs, name: "Node.JS" },
              { id: "nt-2", icon: SiPython, name: "Python" },
              { id: "nt-3", icon: SiReact, name: "React" },
              { id: "nt-4", icon: SiGit, name: "Git" },
              { id: "nt-5", icon: SiAmazon, name: "AWS" },
              { id: "nt-6", icon: SiDocker, name: "Docker" },
              { id: "nt-7", icon: SiPostgresql, name: "PostgreSQL" },
            ],
          },
          {
            text: "Built UI framework for AI based search capability using React and tailwind css to help users find relevant information quickly and efficiently.",
          },
          {
            text: "Optimized latency-critical APIs by reducing redundant DB calls and implementing object caching, resulting in significant performance improvements.",
          },
          {
            text: "Worked on Accessability and reduced initial load time by implementing code splitting and lazy loading for React components and reducing bundle sizes and removing unused APIs.",
          },
          {
            text: "Fixed critical bugs and resolved P0 incidents, significantly enhancing system resilience and reliability.",
          },
        ],
      },
    ],
  },
  {
    organisation: "SalientMinds Pvt. Ltd.",
    logo: sm,
    link: "https://salientminds.com/",
    positions: [
      {
        title: "Software Development Engineer",
        duration: "June 2024 — Oct 2024",
        content: [
          {
            text: "Played a key role in migrating non-customer outbound workflows from a monolith to microservices by developing several APIs and collaborating with UI and QA teams.",
            tech: [
              { id: "fk-1", icon: SiNestjs, name: "NestJS" },
              { id: "fk-2", icon: SiPostgresql, name: "PostgreSQL" },
              { id: "fk-3", icon: SiAngular, name: "Angular" },
              { id: "fk-4", icon: SiMysql, name: "MySQL" },
              { id: "fk-5", icon: SiTailwindcss, name: "Tailwind CSS" },
            ],
          },
          {
            text: "Built a CLI tool (sc-warehouse screen finder) to help developers locate active Kubernetes pod screens, reducing on-call resolution time.",
          },
          {
            text: "Optimized latency-critical APIs by reducing redundant DB calls and implementing object caching, resulting in significant performance improvements.",
          },
          {
            text: "Spearheaded platform-wide stability initiatives; resolved numerous P0 incidents and addressed critical NFRs, significantly enhancing system resilience.",
          },
          {
            text: "Emerged as a Subject Matter Expert (SME) within the picking domain, providing expertise on complex technical challenges and new feature development.",
          },
        ],
      },
    ],
  },
  {
    organisation: "Mrikal Studios",
    logo: mrikallogo,
    link: "https://www.mrikal.com/",
    positions: [
      {
        title: "Software Engineer",
        duration: "Dec 2022 — June 2024",
        content: [
          {
            text: "Developed a complex CRM system (frontend & backend) enabling real-time tracking of customer interactions and increasing user engagement by 40%.",
            tech: [
              { id: "e-2", icon: SiReact, name: "React" },
              { id: "e-3", icon: SiAntdesign, name: "Ant Design" },
              { id: "e-4", icon: SiSwift, name: "Swift" },
              { id: "e-5", icon: SiNestjs, name: "NestJS" },
              { id: "e-6", icon: SiPostgresql, name: "PostgreSQL" },
              { id: "e-7", icon: SiMongodb, name: "MongoDB" },
              { id: "e-1", icon: SiTypescript, name: "TypeScript" },
            ],
          },
          {
            text: "Collaborated with cross-functional teams to design and implement new features for app screens in React Native, resulting in a 30% increase in user engagement.",
          },
          {
            text: "Developed and integrated a secure login system for customers in the React Native app, reducing login errors by 15% and increasing user satisfaction by 20%.",
          },
        ],
      },
    ],
  },
  {
    organisation: "Nevrio Technologies",
    logo: nevriologo,
    link: "https://www.nevrio.tech/",
    positions: [
      {
        title: "Software Engineer",
        duration: "June 2021 — Dec 2022",
        content: [
          {
            text: "Developed a complex CRM system (frontend & backend) enabling real-time tracking of customer interactions and increasing user engagement by 40%.",
            tech: [
              { id: "e-2", icon: SiReact, name: "React" },
              { id: "e-3", icon: SiAntdesign, name: "Ant Design" },
              { id: "e-4", icon: SiSwift, name: "Swift" },
              { id: "e-5", icon: SiNestjs, name: "NestJS" },
              { id: "e-6", icon: SiPostgresql, name: "PostgreSQL" },
              { id: "e-7", icon: SiMongodb, name: "MongoDB" },
              { id: "e-1", icon: SiTypescript, name: "TypeScript" },
            ],
          },
          {
            text: "Collaborated with cross-functional teams to design and implement new features for app screens in React Native, resulting in a 30% increase in user engagement.",
          },
          {
            text: "Developed and integrated a secure login system for customers in the React Native app, reducing login errors by 15% and increasing user satisfaction by 20%.",
          },
        ],
      },
    ],
  },
  {
    organisation: "Star Sun Technologies",
    logo: trinit,
    link: "https://github.com/TRI-NIT",
    positions: [
      {
        title: "Web Developer",
        duration: "Feb 2021 — June 2021",
        content: [
          {
            text: "Contributed to Tri-Nit hackathon website.",
            link: "https://github.com/TRI-NIT",
            tech: [
              { id: "t-1", icon: SiReact, name: "React" },
              { id: "t-2", icon: SiNodedotjs, name: "Node.js" },
              { id: "t-3", icon: SiMui, name: "Material UI" },
            ],
          },
        ],
      },
    ],
  }
];
