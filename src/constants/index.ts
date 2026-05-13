export { SOCIAL_MEDIA } from "./socialMedia";
export type { SocialLink } from "./socialMedia";

export { SKILLS_LIST } from "./skillsList";
export type { Skill, SkillGroup } from "./skillsList";

export { EXPERIENCES } from "./experience";
export type { Experience, Position, TechItem } from "./experience";

export { EDUCATION_LIST } from "./education";
export type { Education } from "./education";

export { PROJECTS } from "./projects";
export type { Project, TechIcon } from "./projects";

export {
  OPEN_SOURCE_CONTRIBUTIONS,
  getOrgSummaries,
} from "./openSource";
export type { Contribution, OrgSummary } from "./openSource";

export const RESUME_LINK =
  "https://drive.google.com/file/d/1r5gNY9tkSnDDxkZ1Eu5lPdT7DqGe6mc3/view?usp=sharing";
export const REPO_LINK = "https://github.com/SagarTamrakar/PersonalPortfolio";

export const ABOUT_ME = {
  name: "Sagar Tamrakar",
  firstName: "Sagar",
  lastName: "Tamrakar",
  tagLine:
    "Transforming Ideas into High-Quality Products | Senior Fullstack Developer | DevOps & AI/ML Specialist | Quality-Driven Delivery.",
  intro: "Software Development Engineer based in India.",
  email: "sagar.tamrakar512@gmail.com",
};

export const NAV_LINKS = [
  { link: "#experience", title: "Experience" },
  { link: "#skills", title: "Skills" },
  { link: "#education", title: "Education" },
  { link: "#projects", title: "Projects" },
  // { link: "#opensource", title: "Open Source" },
  { link: "#contact", title: "Contact" },
];
