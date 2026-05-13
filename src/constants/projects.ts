import type { IconType } from "react-icons";
import {
  SiExpress,
  SiMongodb,
  SiMui,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiRedux,
  SiSupabase,
  SiTailwindcss,
  SiStripe,
  SiVuedotjs,
  SiDocker,
  SiAmazon,
  SiNestjs,
  SiPostgresql,
  SiAngular,
  SiPython,
  SiJest,
  SiPodman,
  SiCheckmarx,
  SiAmazondynamodb,
  SiAmazonsqs,
  SiAndroid,
  SiApachekafka,
  SiApple,
  SiBootstrap,
  SiCypress,
  SiElasticsearch,
  SiFirebase,
  SiFlask,
  SiJsonwebtokens,
  SiMysql,
  SiOkta,
  SiRedis,
  SiSentry,
  SiStrapi,
  SiSwift,
  SiTwilio,
} from "react-icons/si";
import pwc from "@/assets/images/Experience/pwc.png";
import sm from "@/assets/images/Experience/sm.png";
import nevriologo from "@/assets/images/Experience/image.png";
import trinit from "@/assets/images/Experience/TriNit.jfif";
import mrikallogo from "@/assets/images/Experience/mrikallogo.png";


export interface TechIcon {
  id: string;
  icon: IconType;
  name: string;
}

export interface Project {
  id: string;
  title: string;
  github?: string;
  link?: string;
  image?: string;
  content: string;
  stack: TechIcon[];
}

export const PROJECTS: Project[] = [
  // ==========================================
  // PWC INDIA PROJECTS
  // ==========================================
  {
    id: "project-lillynow-search",
    title: "LillyNow Search & Chatbot",
    image: pwc,
    content: "Specialized search service and chatbot across enterprise platforms. Focused on ARIA accessibility compliance, manual/unit testing, security remediation, and custom LDS components.",
    stack: [
      { id: "lns-1", icon: SiReact, name: "React" },
      { id: "lns-2", icon: SiTailwindcss, name: "Tailwind" },
      { id: "lns-3", icon: SiJest, name: "Jest" }
    ]
  },
  {
    id: "project-query-assistant",
    title: "Amigo & Query Assistant",
    image: pwc,
    content: "Enterprise query resolution platform for line members, utilizing interactive Power BI dashboards, predictive prompt configurations, Veeva Vault document management, and inline PDF viewers.",
    stack: [
      { id: "qa-1", icon: SiVuedotjs, name: "Vue.js" },
      { id: "qa-2", icon: SiDocker, name: "Docker" },
      { id: "qa-3", icon: SiAmazon, name: "AWS ECS" },
      { id: "qa-4", icon: SiPodman, name: "Podman" }
    ]
  },
  {
    id: "project-pwc-governance",
    title: "UI Governance, CR & CAPA Automation",
    image: pwc,
    content: "Managed deployment cycles by driving Change Requests (CR) and Corrective and Preventive Actions (CAPA) through security scans, cross-stakeholder alignment, and production deployments.",
    stack: [
      { id: "gov-1", icon: SiCheckmarx, name: "Checkmarx" }
    ]
  },

  // ==========================================
  // SALIENTMINDS PROJECTS
  // ==========================================
  {
    id: "project-xnode-ai",
    title: "Xnode.ai",
    image: sm,
    content: "An AI-powered collaboration platform designed to connect, manage, and engage distributed enterprise agents and machine learning models securely across network boundaries.",
    stack: [
      { id: "xn-1", icon: SiNodedotjs, name: "Node.js" },
      { id: "xn-2", icon: SiNestjs, name: "NestJS" },
      { id: "xn-3", icon: SiPostgresql, name: "PostgreSQL" },
      { id: "xn-4", icon: SiAngular, name: "Angular" },
      { id: "xn-5", icon: SiDocker, name: "Docker" },
      { id: "xn-6", icon: SiPython, name: "Python" }
    ]
  },

  // ==========================================
  // MRIKAL STUDIOS PROJECTS
  // ==========================================
  {
    id: "project-medvol-superset",
    title: "Medvol Data Ecosystem Analytics",
    image: mrikallogo,
    content: "Deployed Apache Superset with custom Google SSO, Flask App Builder (FAB), and OpenFGA fine-grained authorization. Integrated AWS Cognito triggers for automated user management.",
    stack: [
      { id: "mv-1", icon: SiPython, name: "Python" },
      { id: "mv-2", icon: SiFlask, name: "Flask" },
      { id: "mv-3", icon: SiAmazon, name: "AWS Cognito" },
      { id: "mv-4", icon: SiPostgresql, name: "PostgreSQL" },
      { id: "mv-5", icon: SiRedis, name: "Redis" },
      { id: "mv-6", icon: SiElasticsearch, name: "Elasticsearch" }
    ]
  },
  {
    id: "project-sdt-tool",
    title: "Synthetic Data Tool (SDT)",
    image: mrikallogo,
    content: "Built a medical compliance testing utility for Carelon/Simplify to manage 834 EDI data. Handled high-density Oracle SQL query parsing, Okta identity federation, and automated pagination engines.",
    stack: [
      { id: "sdt-1", icon: SiPython, name: "Python/WT-Forms" },
      { id: "sdt-2", icon: SiFlask, name: "Flask" },
      { id: "sdt-3", icon: SiReact, name: "React" },
      { id: "sdt-4", icon: SiMysql, name: "Oracle SQL" },
      { id: "sdt-5", icon: SiOkta, name: "Okta" }
    ]
  },
  {
    id: "project-capacity-tool",
    title: "Enterprise Resource Capacity Planner",
    image: mrikallogo,
    content: "Developed complex pivot-table budgeting tools tracking vendor rate structures, intake allocations, and reconciliation metrics.",
    stack: [
      { id: "cap-1", icon: SiReact, name: "React" },
      { id: "cap-2", icon: SiNodedotjs, name: "Node.js" }
    ]
  },
  {
    id: "project-byob",
    title: "BYOB Serverless System",
    image: mrikallogo,
    content: "Architected a decoupling tier deploying targeted Serverless functions and microservices with streamlined endpoint connectivity mechanisms.",
    stack: [
      { id: "byob-1", icon: SiAmazon, name: "AWS Lambda" },
      { id: "byob-2", icon: SiAmazondynamodb, name: "DynamoDB" },
      { id: "byob-3", icon: SiNodedotjs, name: "Node.js" },
      { id: "byob-4", icon: SiReact, name: "React" }
    ]
  },
  {
    id: "project-legato-tuning",
    title: "Legato Cloud Tuning Engine",
    image: mrikallogo,
    content: "Optimized infrastructure performance for the Legato system via Lambda concurrency controls, SQS background patterns, and multi-node index query structures.",
    stack: [
      { id: "leg-1", icon: SiAmazon, name: "AWS Lambda" },
      { id: "leg-2", icon: SiAmazonsqs, name: "Amazon SQS" },
      { id: "leg-3", icon: SiElasticsearch, name: "Elasticsearch" }
    ]
  },

  // ==========================================
  // NEVRIO TECHNOLOGIES PROJECTS
  // ==========================================
  {
    id: "project-ranknrole",
    title: "RankNRole Distributed Architecture",
    image: nevriologo,
    content: "Microservices cluster orchestration operating with distributed pipelines across cloud endpoints. Coupled transactional event routing protocols with end-to-end Cypress UI testing integrations.",
    stack: [
      { id: "rnr-1", icon: SiAmazon, name: "AWS / GCP" },
      { id: "rnr-2", icon: SiApachekafka, name: "Kafka / SQS" },
      { id: "rnr-3", icon: SiStripe, name: "Stripe Payments" },
      { id: "rnr-4", icon: SiDocker, name: "Docker / K8s" },
      { id: "rnr-5", icon: SiCypress, name: "Cypress.js" }
    ]
  },
  {
    id: "project-tsic-ios",
    title: "TSIC Mobile Ecosystem & Webhooks",
    image: nevriologo,
    content: "Designed custom native calendar layers, multi-tenant network authenticators via Alamofire, legacy PHP backends, and Stripe ledger subscription webhooks.",
    stack: [
      { id: "tsic-1", icon: SiSwift, name: "Swift iOS" },
      { id: "tsic-2", icon: SiNodedotjs, name: "Node.js / PHP" },
      { id: "tsic-3", icon: SiStripe, name: "Stripe Webhooks" },
      { id: "tsic-4", icon: SiTwilio, name: "Twilio API" }
    ]
  },
  {
    id: "project-sot-mobile",
    title: "SOT Mobile Core Engine",
    image: nevriologo,
    content: "Maintained critical execution loops across native iOS platforms, driving localized hotfixes, application profiling, and presentation-layer enhancements.",
    stack: [
      { id: "sot-1", icon: SiSwift, name: "Swift iOS" }
    ]
  },
  {
    id: "project-trove-ios",
    title: "Tr0ve App MVP",
    image: nevriologo,
    content: "Refactored presentation layer and reactive analytics charts for an iOS MVP. Re-architected application state hierarchies via Context pipelines.",
    stack: [
      { id: "trv-1", icon: SiReact, name: "React Native / iOS" },
      { id: "trv-2", icon: SiRedux, name: "Redux / Context" },
      { id: "trv-3", icon: SiNextdotjs, name: "Next.js" }
    ]
  },
  {
    id: "project-nextup-poc",
    title: "NextUp System Proof-of-Concept",
    image: nevriologo,
    content: "Conceived and prototyped a native iOS mobile architecture exploring sandbox data pipelines and decoupled internal API routing layers.",
    stack: [
      { id: "nup-1", icon: SiSwift, name: "Swift iOS" }
    ]
  },
  {
    id: "project-sierra-wireless",
    title: "Sierra Wireless QA Matrix",
    image: nevriologo,
    content: "Engineered strict regression validation parameters and cross-platform verification frameworks testing distributed cellular communication networks on mobile ecosystems.",
    stack: [
      { id: "sw-1", icon: SiAndroid, name: "Android Testing" },
      { id: "sw-2", icon: SiApple, name: "iOS Testing" }
    ]
  },
  {
    id: "project-merimoney-strapi",
    title: "Merimoney Financial Engine",
    image: nevriologo,
    content: "Created an isolated back-office content node mapping transactional histories over relational storage platforms under strict telemetry surveillance boundaries.",
    stack: [
      { id: "mm-1", icon: SiStrapi, name: "Strapi CMS" },
      { id: "mm-2", icon: SiPostgresql, name: "PostgreSQL" },
      { id: "mm-3", icon: SiExpress, name: "Express / Node" },
      { id: "mm-4", icon: SiSentry, name: "Sentry Analytics" }
    ]
  },
  {
    id: "project-zoo-mitm",
    title: "Zoo Privacy Proxy Tool",
    image: nevriologo,
    content: "Secured local transit lanes against external traffic interception vectors by coding proxy interception utilities tracking runtime symmetric encryption-decryption sequences.",
    stack: [
      { id: "zoo-1", icon: SiPython, name: "Python / mitmproxy" }
    ]
  },
  {
    id: "project-super-massive",
    title: "Super Massive Cloud Core",
    image: nevriologo,
    content: "Constructed asynchronous real-time server functions manipulating incoming audio-video media payloads using hardware-accelerated processing layers.",
    stack: [
      { id: "sm-1", icon: SiFirebase, name: "Firebase Firestore / Realtime DB" },
      { id: "sm-2", icon: SiNodedotjs, name: "Cloud Functions" }
    ]
  },
  {
    id: "project-baseplay-lib",
    title: "Baseplay Engine Library",
    image: nevriologo,
    content: "Configured custom standalone media parsing modules tracking upstream video packet downloads through low-overhead background workers.",
    stack: [
      { id: "bp-1", icon: SiPython, name: "Python / youtube-dl" }
    ]
  },

  // ==========================================
  // STAR SUN TECHNOLOGIES PROJECTS
  // ==========================================
  {
    id: "project-hind-enterprises",
    title: "Hind Enterprises Platform",
    image: trinit,
    content: "High-volume consumer commerce catalog utilizing Handlebars layouts, Joi model validation filters, secure Bcrypt tokenization, and deep validation testing.",
    stack: [
      { id: "he-1", icon: SiMongodb, name: "MERN Stack" },
      { id: "he-2", icon: SiJest, name: "Jest Testing" },
      { id: "he-3", icon: SiJsonwebtokens, name: "JWT / Bcrypt" }
    ]
  },
  {
    id: "project-toddlertalk-dash",
    title: "ToddlerTalk Dashboard",
    image: trinit,
    content: "Assembled analytical dashboard layers tracking multi-user clinical parameters via flexible structural UI layers, dropping regression issues significantly.",
    stack: [
      { id: "tt-1", icon: SiReact, name: "React" },
      { id: "tt-2", icon: SiPostgresql, name: "MySQL / Node" },
      { id: "tt-3", icon: SiBootstrap, name: "React-Bootstrap" }
    ]
  },
  {
    id: "project-whatsapp-updater",
    title: "WhatsApp Automation Updater",
    image: trinit,
    content: "Engineered parsing scripts monitoring and scraping third-party platform channels, dispatching real-time notifications via secure database state-triggers.",
    stack: [
      { id: "wu-1", icon: SiNodedotjs, name: "Node.js / Axios" },
      { id: "wu-2", icon: SiFirebase, name: "Firebase DB" }
    ]
  },
  {
    id: "project-grow-work",
    title: "Grow Work Commerce Gateway",
    image: trinit,
    content: "Connected digital asset nodes to native web applications using authenticated identity keys alongside secure payment processing integrations.",
    stack: [
      { id: "gw-1", icon: SiStrapi, name: "Strapi CMS" },
      { id: "gw-2", icon: SiJsonwebtokens, name: "JWT Auth" }
    ]
  },
];


