export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skillsData: SkillCategory[] = [
  {
    category: "Languages",
    skills: ["PHP", "Python", "TypeScript", "JavaScript", "Dart", "HTML", "CSS", "C++", "Java"]
  },
  {
    category: "Frameworks",
    skills: ["CodeIgniter 4", "Next.js", "React", "Flutter", "Tailwind CSS", "Bootstrap", "Streamlit", "LangChain"]
  },
  {
    category: "Databases/Tools",
    skills: ["MySQL", "PostgreSQL", "Firebase", "Neon", "FastAPI", "Prisma", "ChromaDB", "Ollama"]
  },
  {
    category: "Dev Tools",
    skills: ["Git", "GitHub", "Postman", "XAMPP", "Laragon", "Power BI", "VS Code", "Antigravity"]
  },
  {
    category: "Design",
    skills: ["Figma", "Canva", "Affinity", "Adobe Creative Suite"]
  }
];
