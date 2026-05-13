import rjit from "@/assets/images/Education/rjit.png";

export interface Education {
  id: string;
  icon: string;
  title: string;
  degree: string;
  duration: string;
  location: string;
  cgpa: string;
  content1: string;
  content2: string;
}

export const EDUCATION_LIST: Education[] = [
  {
    id: "education-1",
    icon: rjit,
    title: "Rustam Ji Institute of Technology, Tekanpur, Gwalior, Madhya Pradesh",
    degree: "Bachelor of Engineering",
    duration: "Aug 2014 — Mar 2018",
    content1: "Major: Automobile Engineering",
    content2: "Minor: Information Technology",
    location: "Gwalior, Madhya Pradesh",
    cgpa: "7.37 CGPA",
  },
];
