import { BtnListType, ProjectListType } from "./types";

export const projectsData: ProjectListType[] = [
  {
    id: 1,
    name: "Validra",
    subHeading: "Smart Document Validity & Renewal Notification App",
    description:
      "Validra is a Flutter-based mobile application that helps users manage important documents by tracking expiry dates, extracting document details using Google ML Kit OCR, and sending timely renewal reminders.",

    sourceLink: "https://github.com/Kishore-k-2004/validra_app",
    techStack: [
      "Flutter",
      "Dart",
      "Firebase Authentication",
      "Google ML Kit",
      "OCR"
    ],
  },
  {
    id: 2,
    name: "Intelligent Excuse Generator",
    subHeading: "AI-Powered Smart Excuse Generator",
    description:
      "An AI-powered web application that generates creative and context-aware excuses for various real-life situations. Users can choose different categories and instantly receive unique, human-like excuses through an intuitive interface.",

    sourceLink: "https://github.com/Kishore-k-2004/intelligent_excuse_generator",
    techStack: [
      "Python",
      "Flask",
      "HTML",
      "CSS",
      "JavaScript",
      "AI"
    ],
  },
  
  
];

export const BtnList: BtnListType[] = [

  { label: "About", link: "/about", icon: "about", newTab: false },
  { label: "Projects", link: "/projects", icon: "projects", newTab: false },
  { label: "Contact", link: "/contact", icon: "contact", newTab: false },
  {
    label: "GitHub",
    link: "https://github.com/Kishore-k-2004",
    icon: "github",
    newTab: true,
  },
  {
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/kishore624341498/",
    icon: "linkedin",
    newTab: true,
  },
  {
    label: "X",
    link: "https://x.com/Kishore_KE",
    icon: "twitter",
    newTab: true,
  },
  {
    label: "Resume",
    link: "https://drive.google.com/file/d/16sRMb-4vPu9eyc7V_3lsQIvHbQ-yHclA/view?usp=sharing",
    icon: "resume",
    newTab: true,
  },
];
