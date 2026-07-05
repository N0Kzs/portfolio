export interface Project {
  id: string;
  name: string;
  date: string;
  role: string;
  stack: string[];
  summary: string;
  description: string;
  logo: string;
  screenshots: string[];
  github?: string;
}

export const projectsData: Project[] = [
  {
    id: "zaegis",
    name: "Zaegis",
    date: "Jan–Dec 2025",
    role: "System Analyst",
    stack: ["Next.js", "React", "Tailwind CSS", "PostgreSQL", "Prisma", "Flask"],
    summary: "Decision Support System for Police Deployment.",
    description: "A decision support system designed to optimize police patrol deployment for the Pavia Police Station. Uses Weighted K-Means Clustering and Maximum Coverage Location Problem (MCLP) algorithms to analyze crime patterns and recommend strategic deployment positions. Features an interactive crime map, temporal filtering with recency decay, heatmap visualization, and an Advanced Deployment Optimizer. Achieved an ISO 25010 software quality grand mean of 4.77. My role: led all system analysis and design — flowcharts, ERDs, DFDs, use case diagrams, Gantt chart, and system architecture diagrams.",
    logo: "/images/projects/zaegis/logo.png",
    screenshots: [
      "/images/projects/zaegis/screenshot-1.png",
      "/images/projects/zaegis/screenshot-2.png"
    ],
    github: "https://github.com/N0Kzs/Zaegis.git"
  },
  {
    id: "tapu",
    name: "TapU",
    date: "Nov–Dec 2024",
    role: "Full Stack Developer",
    stack: ["Dart", "Flutter", "Firebase"],
    summary: "NFC-Based Mobile Attendance System.",
    description: "A full-stack mobile attendance system that uses NFC card tapping to mark student presence in real time. Built for dual roles — Teachers manage sessions and view attendance logs, Students tap in via NFC on iOS and Android. Supports email, Google Sign-In, and biometric authentication. Built with Flutter, Firebase Auth, and Firestore. My role: sole developer — designed and built the entire system end to end.",
    logo: "/images/projects/tapu/logo.png",
    screenshots: [
      "/images/projects/tapu/screenshot-1.png"
    ],
    github: "https://github.com/N0Kzs/TapU.git"
  },
  {
    id: "istronix",
    name: "ISTronix",
    date: "Apr–May 2024",
    role: "Backend Developer",
    stack: ["PHP", "MySQL", "HTML", "CSS", "Bootstrap"],
    summary: "E-Commerce Retail Platform.",
    description: "A full-featured e-commerce retail platform for browsing and purchasing products online. Customers can register, log in, manage their profile, and complete purchases through a shopping cart and checkout flow with automatic inventory decrement and invoice generation. Includes an admin dashboard with Chart.js analytics for monitoring sales and inventory. Built on a normalized relational database handling 55+ products across 6 linked tables. My role: backend developer — database architecture, user management, cart and checkout logic, and admin dashboard.",
    logo: "/images/projects/istronix/logo.png",
    screenshots: [
      "/images/projects/istronix/screenshot-1.png"
    ],
    github: "https://github.com/N0Kzs/ISTronix.git"
  }
];
