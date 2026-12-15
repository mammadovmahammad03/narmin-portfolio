export type Experience = {
  id: string;
  company: string;
  role: string;
  /** The product worked on, as the CV names it next to the company. */
  product?: string;
  /** Employment type — full-time, freelance, internship, remote. */
  employment: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  url?: string;
  urlLabel?: string;
};

export const experience: Experience[] = [
  {
    id: "azerimed",
    company: "AzeriMed MMC",
    role: "Flutter Developer",
    product: "Seba — development & support",
    employment: "Full-time",
    period: "Apr 2026 — Present",
    location: "Baku, Azerbaijan",
    summary:
      "Developing and supporting Seba, a live mobile app — new features built on Clean Architecture rather than assembled screen by screen.",
    highlights: [
      "Built scalable mobile features using Clean Architecture, BLoC and GetIt.",
      "Developed the bonus, notification (Firebase Cloud Messaging) and login / guest flows.",
      "Managed remote and local data sources to optimise application performance.",
      "Collaborated on code reviews, fixed bugs and supported the live app.",
    ],
    stack: [
      "Flutter",
      "Dart",
      "Clean Architecture",
      "BLoC",
      "GetIt",
      "Firebase Cloud Messaging",
      "REST API",
      "Git",
    ],
  },
  {
    id: "unmatrix",
    company: "UNMATRIX",
    role: "Freelance Flutter Developer",
    product: "Goal Tracking App — iOS & Android",
    employment: "Freelance",
    period: "2026",
    location: "Remote",
    summary:
      "A goal-tracking app for iOS and Android, built from client requirements and Figma designs against a Django REST backend.",
    highlights: [
      "Developed features in Flutter and Riverpod from client requirements and Figma designs.",
      "Implemented onboarding, focus timer sessions, weekly planning and an in-app rewards shop.",
      "Integrated a Django REST backend via Dio, coordinating API contract changes with the backend team.",
      "Built timezone-aware scheduling logic; delivered through GitLab merge requests and release builds.",
    ],
    stack: [
      "Flutter",
      "Dart",
      "Riverpod",
      "Dio",
      "Django REST API",
      "Figma",
      "GitLab",
    ],
  },
  {
    id: "codewus",
    company: "Codewus",
    role: "Junior Flutter Developer",
    employment: "Remote",
    period: "Jan 2026 — Apr 2026",
    location: "Baku, Azerbaijan",
    summary:
      "Remote work on the interface layer — responsive screens that had to hold their shape across real device sizes, fed by live API data.",
    highlights: [
      "Implemented responsive UI screens, applied Provider and integrated REST APIs.",
      "Collaborated within a development team and managed code using Git and GitHub.",
      "Focused on modern design and displaying dynamic data from APIs.",
    ],
    stack: [
      "Flutter",
      "Dart",
      "Provider",
      "REST API",
      "Responsive UI",
      "Git",
      "GitHub",
    ],
    url: "https://www.alfaec.com/ar/",
    urlLabel: "alfaec.com",
  },
  {
    id: "greentech",
    company: "GreenTech MMC",
    role: "Flutter Intern",
    product: "GreenPay — support",
    employment: "Internship · On-site",
    period: "Jan 2025 — Dec 2025",
    location: "Baku, Azerbaijan",
    summary:
      "A full year on-site supporting GreenPay, and where the mobile work actually started — screens, APIs, state and the habit of cleaning up after yourself.",
    highlights: [
      "Supported the app: debugging, performance optimisation and UI fixes.",
      "Developed and improved Flutter-based mobile application screens.",
      "Integrated REST APIs and managed application state using Provider.",
      "Implemented responsive and modern UI components.",
      "Collaborated with team members using Git and GitHub.",
      "Followed clean code principles and improved code structure.",
    ],
    stack: [
      "Flutter",
      "Dart",
      "Provider",
      "REST API",
      "Responsive UI",
      "Git",
      "GitHub",
    ],
  },
];
