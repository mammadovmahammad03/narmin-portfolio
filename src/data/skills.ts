export type SkillGroup = {
  id: string;
  title: string;
  index: string;
  caption: string;
  items: string[];
};

/**
 * The CV lists every mobile skill under one heading. Here it is split in two
 * so neither tab turns into a sixteen-row list.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "mobile",
    title: "Mobile Development",
    index: "01",
    caption: "The core discipline — apps on real devices, through to the stores.",
    items: [
      "Flutter",
      "Dart",
      "Swift",
      "Kotlin",
      "Firebase",
      "Responsive UI Design",
      "App Store & Google Play publishing",
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Data",
    index: "02",
    caption: "How the code is structured, how state moves and how data arrives.",
    items: [
      "Clean Architecture",
      "BLoC",
      "Riverpod",
      "Provider",
      "GetIt",
      "GoRouter",
      "Dio",
      "REST APIs",
      "JSON",
    ],
  },
  {
    id: "web",
    title: "Web Technologies",
    index: "03",
    caption: "A full-stack training's worth of front-end foundation.",
    items: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript (ES6+)", "React"],
  },
  {
    id: "tools",
    title: "Tools",
    index: "04",
    caption: "Version control, API work and design hand-off, used daily in a team.",
    items: ["Git", "GitHub", "GitLab", "Postman", "Swagger", "Figma"],
  },
];

/** Flattened for the marquee strip. */
export const marqueeSkills = skillGroups.flatMap((group) => group.items);
