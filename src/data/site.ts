/**
 * Single source of truth for identity + contact details.
 * Everything here is taken verbatim from Narmin's CV — nothing is invented.
 */

import { withBasePath } from "@/lib/basePath";

/** Set by the deploy workflow from the GitHub Pages URL (or the custom domain). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://mammadovmahammad03.github.io/narmin-portfolio"
).replace(/\/$/, "");

export const site = {
  firstName: "Narmin",
  lastName: "Gahramanova",
  fullName: "Narmin Gahramanova",
  role: "Flutter Developer",
  location: "Baku, Azerbaijan",
  email: "gahramanovanarmin02@gmail.com",
  phone: "+994 55 895 55 57",
  phoneHref: "tel:+994558955557",
  linkedin: "https://www.linkedin.com/in/narmin-gahramanova-942796384",
  /** Served from /public. Replace that file to update the CV everywhere. */
  cv: withBasePath("/Narmin_Gahramanova_CV.pdf"),
  cvFileName: "Narmin_Gahramanova_CV.pdf",
  availability: "Currently at AzeriMed MMC",
} as const;

export const navItems = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export const languages = [
  { name: "Azerbaijani", level: "Native" },
  { name: "English", level: "Intermediate" },
] as const;
