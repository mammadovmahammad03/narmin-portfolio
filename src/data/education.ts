export type Credential = {
  id: string;
  title: string;
  institution: string;
  period: string;
  meta?: string;
  detail: string;
};

export const education: Credential[] = [
  {
    id: "asoiu",
    title: "B.Sc. Oil and Gas Engineering",
    institution: "Azerbaijan State Oil and Industry University",
    period: "2020 — 2024",
    meta: "GPA 89/100",
    detail: "SABAH Honors Program (top-performing students), 2021 — 2024",
  },
];

export const training: Credential[] = [
  {
    id: "peerstack",
    title: "FullStack Developer Trainee",
    institution: "Peerstack Academy",
    period: "2025",
    detail:
      "Built responsive web interfaces with HTML, CSS, JavaScript and basic React applications; implemented core programming concepts in C.",
  },
];
