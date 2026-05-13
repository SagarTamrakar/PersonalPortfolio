import rjit from "@/assets/images/Education/rjit.png";

export interface Education {
  id: string;
  icon: string;
  title: string;
  degree: string;
  duration: string;
  location: string;
  content1: string;
  content2: string;
}

export const EDUCATION_LIST: Education[] = [
  {
    id: "education-1",
    icon: rjit,
    title: "Rustam Ji Institute of Technology, Tekanpur, Gwalior, Madhya Pradesh",
    degree: "Bachelor of Engineering",
    duration: "December 2020 — April 2024",
    content1: "Major: Automobile Engineering",
    content2: "Minor: Information Technology",
    location: "Gwalior, Madhya Pradesh",
  },
];
