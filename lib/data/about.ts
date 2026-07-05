export interface AboutData {
  name: string;
  role: string;
  summary: string;
  profileImage: string;
}

export const about: AboutData = {
  name: "RJ Marc V. Daligdig",
  role: "Information Systems Graduate · Full Stack Developer",
  summary:
    "I'm a fresh BS Information Systems graduate from West Visayas State University, " +
    "specializing in Business Application Development. I build full-stack web and mobile " +
    "applications — from government assistance platforms to decision support systems — with " +
    "a focus on clean architecture, real-world data, and measurable impact. I'm actively " +
    "seeking opportunities where I can contribute as a developer and keep growing.",
  profileImage: "/images/about/profile.jpg", // TODO: drop in your professional photo
};
