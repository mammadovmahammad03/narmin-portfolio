import type { PhoneScreen } from "@/components/ui/PhoneMock/PhoneMock";
import { withBasePath } from "@/lib/basePath";

export type Project = {
  id: string;
  title: string;
  status: string;
  year: string;
  role: string;
  client: string;
  tagline: string;
  overview: string;
  responsibilities: string[];
  stack: string[];
  /** Real captures shown inside the phone frames. */
  screens?: PhoneScreen[];
  /** Caption printed under the frames — states exactly what is being shown. */
  screensCaption?: string;
  url?: string;
  urlLabel?: string;
};

export const projects: Project[] = [
  {
    id: "aisha-couture",
    title: "Aisha Couture",
    status: "App pre-launch",
    year: "2026",
    role: "Junior Flutter Developer",
    // Built during the Codewus role (the CV lists it as Junior Flutter
    // Developer, Remote). An earlier CV filed the same work under "AlfaPay".
    client: "Codewus",
    tagline: "An e-commerce mobile application, built in Flutter.",
    overview:
      "A real-world e-commerce product developed with Flutter while at Codewus. The work covered implementing and improving responsive UI screens, managing application state with Provider, and wiring the interface to live data through REST APIs — delivered inside a development team using Git and GitHub.",
    responsibilities: [
      "Implemented and improved responsive UI screens in Flutter.",
      "Applied Provider for state management across the application.",
      "Integrated REST APIs to fetch and display dynamic data.",
      "Collaborated within a development team, managing code with Git and GitHub.",
    ],
    stack: [
      "Flutter",
      "Dart",
      "Provider",
      "REST API",
      "JSON",
      "Responsive UI",
      "Git",
      "GitHub",
    ],
    screens: [
      {
        src: withBasePath("/projects/aisha-couture/catalogue.webp"),
        alt: "Aisha Couture couture collection listing, shown at phone width",
      },
      {
        src: withBasePath("/projects/aisha-couture/home.webp"),
        alt: "Aisha Couture home screen with the collection hero, shown at phone width",
      },
    ],
    screensCaption:
      "The live Aisha Couture storefront at phone width. The Flutter application itself is still pre-launch.",
    url: "https://www.aishacouture.com",
    urlLabel: "aishacouture.com",
  },
];
