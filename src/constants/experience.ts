import type { IconType } from "react-icons";
import {
  SiAib,
  SiAmazon,
  SiAmazonecs,
  SiAmazonsqs,
  SiAngular,
  SiAntdesign,
  SiCheckmarx,
  SiDocker,
  SiFirebase,
  SiFlask,
  SiKubernetes,
  SiMlb,
  SiMongodb,
  SiMui,
  SiMysql,
  SiNestjs,
  SiNginx,
  SiNginxproxymanager,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedux,
  SiStripe,
  SiSwift,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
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
            text: "LillyNow Search & Chatbot: Architected a specialized search service and chatbot UI using React.js and Shadcn UI, implementing ARIA accessibility standards and ensuring 100% responsiveness across enterprise document platforms.",
            tech: [
              { id: "pwc-1", icon: SiReact, name: "React" },
              { id: "pwc-2", icon: SiTailwindcss, name: "Tailwind" },
            ],
          },
          {
            text: "Amigo & Query Assistant: Developed a robust query resolution platform using Vue.js, integrated with Power BI dashboards and Veeva Vault to facilitate seamless data exploration and document viewing for line members.",
            tech: [
              { id: "pwc-3", icon: SiVuedotjs, name: "Vue.js" },
              { id: "pwc-4", icon: SiDocker, name: "Docker" },
              { id: "pwc-5", icon: SiAmazon, name: "AWS ECS" },
              { id: "pwc-6", icon: SiCheckmarx, name: "Checkmarx" },
            ],
          },
          {
            text: "Governance & Compliance: Led UI deployment workflows by managing Change Requests (CR) and Corrective and Preventive Actions (CAPA), coordinating with stakeholders to ensure rigorous security scans and performance validation.",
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
            text: "Xnode.ai: Engineered backend APIs using Node.js and PostgreSQL to connect AI agents and models across enterprise network boundaries, maintaining full governance, observability, and network security control.",
            tech: [
              { id: "sm-1", icon: SiNodedotjs, name: "Node.js" },
              { id: "sm-2", icon: SiNestjs, name: "NestJS" },
              { id: "sm-3", icon: SiPostgresql, name: "PostgreSQL" },
              { id: "sm-4", icon: SiAngular, name: "Angular" },
              { id: "mk-13", icon: SiDocker, name: "Docker" },
              { id: "mk-14", icon: SiPython, name: "Python" }
            ],
          },
          {
            text: "Latency Optimization: Implemented performance-tuning solutions to reduce application latency, optimizing data-heavy workflows and enhancing frontend responsiveness within the Angular framework.",
          },
          {
            text: "Enterprise AI Integration: Facilitated the deployment of complex AI workflows by building scalable microservices that adhere to strict corporate network boundaries and data privacy regulations.",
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
            text: "Medvol Data Ecosystem: Engineered a sophisticated data analytics layer by deploying Apache Superset with custom OAuth2 (Google SSO) and Flask App Builder (FAB). Implemented a complex fine-grained authorization system using OpenFGA and AWS Cognito triggers to manage secure, hierarchical access for medical entities.",
            tech: [
              { id: "mk-1", icon: SiPython, name: "Python" },
              { id: "mk-2", icon: SiFlask, name: "Flask" },
              { id: "mk-3", icon: SiAmazon, name: "AWS Cognito" },
              { id: "mk-4", icon: SiPostgresql, name: "PostgreSQL" }
            ],
          },
          {
            text: "Synthetic Data Tool (SDT): Architected a specialized automation engine for Carelon/Simplify to manage 834 EDI dental application data. Developed optimized Raw SQL query structures to fetch data across massive, interconnected database schemas, reducing data generation time for QA teams significantly.",
            tech: [
              { id: "mk-5", icon: SiMysql, name: "Oracle SQL" },
              { id: "mk-6", icon: SiReact, name: "React" },
              { id: "mk-7", icon: SiPython, name: "Python/WT-Forms" }
            ],
          },
          {
            text: "Capacity & Infrastructure: Built a comprehensive enterprise capacity tool featuring high-performance pivot tables for resource allocation, vendor rate management, and project intake reconciliation. Optimized cloud infrastructure for the Legato platform using AWS Lambda concurrency tuning and SQS-driven background processing.",
            tech: [
              { id: "mk-8", icon: SiAmazon, name: "AWS Lambda" },
              { id: "mk-10", icon: SiNodedotjs, name: "Node.js" },
              { id: "mk-11", icon: SiAmazonsqs, name: "Amazon SQS" },
              { id: "mk-12", icon: SiAmazonecs, name: "Amazon ECS" },
              { id: "mk-13", icon: SiDocker, name: "Docker" }
            ]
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
            text: "RankNRole: Developed microservices architecture deployed on GCP/AWS using Kubernetes and Docker, integrating Kafka for event-driven messaging and Stripe for secure global payments.",
            tech: [
              { id: "nv-1", icon: SiAmazon, name: "AWS" },
              { id: "nv-2", icon: SiStripe, name: "Stripe" },
              { id: "nv-3", icon: SiDocker, name: "Docker" },
              { id: "nv-4", icon: SiNginx, name: "Nginx" },
            ],
          },
          {
            text: "Mobile Portfolio (TSIC, SOT, Tr0ve): Spearheaded iOS MVP development using Swift and Redux, implementing custom UI components (FScalendar) and secure Almofire-based authentication modules.",
            tech: [
              { id: "nv-4", icon: SiSwift, name: "Swift" },
              { id: "nv-5", icon: SiRedux, name: "Redux" },
              { id: "nv-6", icon: SiPython, name: "Python" },
            ],
          },
          {
            text: "Web & Security Tools: Built Zoo and Merimoney, focusing on MITM proxy request-response encryption/decryption and Strapi-managed content delivery systems.",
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
            text: "Hind Enterprises: Developed a high-traffic MERN stack application with E-Handlebars templates, implementing JWT/Bcrypt authentication and Joi for rigorous data validation.",
            tech: [
              { id: "st-1", icon: SiMongodb, name: "MongoDB" },
              { id: "st-2", icon: SiNodedotjs, name: "Express" },
            ],
          },
          {
            text: "Growwork & Automation: Integrated Razorpay payment gateways and managed dynamic content via Strapi; developed a WhatsApp updater utility using Node-fetch and Firebase.",
            tech: [
              { id: "st-3", icon: SiFirebase, name: "Firebase" },
            ]
          },
          {
            text: "Frontend Modernization: Enhanced user engagement for ToddlerTalk by building a responsive React dashboard using React-Bootstrap, reducing UI-related bug reports by 25%.",
          },
        ],
      },
    ],
  }
];