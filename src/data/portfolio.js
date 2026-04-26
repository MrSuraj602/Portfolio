const personal = {
  name: "Suraj Rathod",
  role: "java Full Stack Developer",
  tagline: "Building reliable backends and refined interfaces.",
  intro: "I craft full-stack applications that pair clean Java backends with thoughtful React frontends. Currently exploring Spring Boot and shipping a hackathon discovery platform.",
  email: "surajop609@gmail.com",
  github: "https://github.com/MrSuraj602",
  linkedin: "https://www.linkedin.com/in/surajrathod6/",
  location: "Pune,India"
};
const timeline = [
  {
    year: "2024",
    title: "First lines of code \u2014 C",
    description: "Started programming with C. Loops, pointers and the joy of seeing 'Hello, World' compile.",
    tag: "Foundations"
  },
  {
    year: "2024",
    title: "HTML, CSS & Amazon Clone",
    description: "Picked up the web basics and built a pixel-leaning Amazon clone \u2014 my first taste of layout, flex and grid.",
    tag: "Frontend"
  },
  {
    year: "2025",
    title: "Java & Data Structures",
    description: "Dove into Java OOP and DSA \u2014 arrays, trees, graphs and the patterns that show up in every interview.",
    tag: "Core"
  },
  {
    year: "2025",
    title: "Learning Spring Boot",
    description: "Building REST APIs, wiring up JPA, security and learning the patterns of production Java.",
    tag: "Backend"
  },
 {
  year: "2026",
  title: "React & Tailwind Development",
  description: "Learned React fundamentals and built modern, responsive UIs using Tailwind CSS with component-based architecture.",
  tag: "Learning"
},
  {
    year: "2026",
    title: "Hackathon Alert \u2014 full stack",
    description: "Currently shipping a full-stack platform that aggregates and notifies developers about upcoming hackathons.",
    tag: "Shipping"
  }
];
const projects = [
  {
    title: "Hackathon Alert",
    description: "A full-stack platform that aggregates upcoming hackathons and notifies developers based on their interests and skills.",
    stack: ["Spring Boot", "React", "MongoDB", "Tailwind"],
    github: "https://github.com/",
    demo: "https://example.com",
    videoId: "dQw4w9WgXcQ",
    accent: "01"
  },
{
  title: "AI Email Assistant",
  description: "Built an AI-powered email assistant that reads incoming emails and generates context-aware replies using the Gemini API. Integrated directly with Gmail via an 'AI Reply' button for instant responses, and also developed a responsive frontend where users can paste email content to generate replies efficiently.",
  stack: ["Spring Boot", "React", "Gemini API", "Gmail API", "REST"],
  github: "https://github.com/",
  demo: "https://example.com",
  videoId: "YOUR_VIDEO_ID",
  accent: "02"
},
  {
    title: "Amazon Clone",
    description: "Front-end recreation of the Amazon shopping experience \u2014 focused on layout fidelity and responsive grids.",
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/",
    demo: "https://example.com",
    videoId: "dQw4w9WgXcQ",
    accent: "03"
  },
  {
    title: "DSA Visualizer",
    description: "Interactive visualizer for sorting and graph algorithms with step-through controls and Big-O notes.",
    stack: ["Java", "React", "Canvas"],
    github: "https://github.com/",
    demo: "https://example.com",
    videoId: "dQw4w9WgXcQ",
    accent: "04"
  }
];
const codingProfiles = [
  {
    platform: "LeetCode",
    username: "surajrathod",
    url: "https://leetcode.com/u/Suraj609/",
    solved: "85+",
    accent: "01",
    highlights: ["Arrays", "Strings", "Sliding Window", "Two Pointers"]
  },
  {
    platform: "GeeksforGeeks",
    username: "surajrathod",
    url: "https://www.geeksforgeeks.org/profile/surajo72ys?tab=activity",
    solved: "35+",
    accent: "02",
    highlights: ["Linked List", "Recursion", "Trees", "Hashing"]
  }
];
const totalSolved = codingProfiles
  .map(p => parseInt(p.solved))
  .reduce((sum, val) => sum + val, 0);
const codingStats = {
  totalSolved: `${totalSolved}+`,
  blurb: "Actively practicing Data Structures and Algorithms — patterns, edge cases, and clean Java solutions."
};
const skills = [
  { name: "Java", level: 90, group: "Core" },
  { name: "Data Structures & Algorithms", level: 82, group: "Core" },
  { name: "Spring Boot", level: 70, group: "Backend" },
  { name: "MongoDB", level: 72, group: "Backend" },
  { name: "MySQL", level: 78, group: "Backend" },
  { name: "React", level: 80, group: "Frontend" },
  { name: "JavaScript", level: 85, group: "Frontend" },
  { name: "HTML", level: 92, group: "Frontend" },
  { name: "CSS / Tailwind", level: 88, group: "Frontend" }
];
export {
  codingProfiles,
  codingStats,
  personal,
  projects,
  skills,
  timeline
};
