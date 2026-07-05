export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  date: string;
  bullets: string[];
  awardingPhoto?: string;
}

export const experienceData: ExperienceItem[] = [
  {
    id: "dost-intern",
    role: "Full Stack Developer Intern",
    company: "DOST Region VI",
    date: "Jan 20–Apr 30, 2026",
    bullets: [
      "Migrated the FIRRST assistance-tracking system from CodeIgniter 3 to CodeIgniter 4 (226→273 files restructured, 6 years of production data, 5,565 requests, 2,604 firms)",
      "Replaced a 900-line monolithic CI3 session-based auth controller with stateless JWT authentication across 7 user roles",
      "Built the RTA module (full CRUD) with ApexCharts dashboards, covering 25,000+ logged status-change events",
      "Integrated the IMPRESSION API, syncing 3,122 firm/cooperator records across 9 PSI sectors",
      "Built an AI analytics feature (Ollama, LangChain, FastAPI, ChromaDB) ingesting data in 1,000-record batches, with linear regression forecasting on 12-month windows"
    ],
    awardingPhoto: "/images/experience/dost-awarding.jpg"
  }
];
