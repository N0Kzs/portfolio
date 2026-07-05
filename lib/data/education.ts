export interface Honor {
  label: string;
}

export interface EducationData {
  school: string;
  degree: string;
  major: string;
  graduationYear: string;
  logo: string;
  honors: Honor[];
}

export const education: EducationData = {
  school: "West Visayas State University",
  degree: "Bachelor of Science in Information Systems",
  major: "Major in Business Application Development",
  graduationYear: "2025",
  logo: "/images/education/wvsu-logo.png", // TODO: drop in WVSU logo
  honors: [
    { label: "Magna Cum Laude" },
    { label: "Most Outstanding Graduate of BSIS" },
    { label: "Academic Gold Medalist (4th Year)" },
    { label: "Academic Silver Medalist (1st–3rd Year)" },
  ],
};
