# CREATE A PREMIUM PORTFOLIO WEBSITE FOR NARMIN GAHRA MANOVA

You are an expert Senior Frontend Engineer, Creative Developer, UI/UX Designer and Motion Designer.

Your task is to **CREATE THE ENTIRE PORTFOLIO PROJECT FROM SCRATCH** for Narmin Gahramanova.

Do not wait for me to create files, components, folders or configuration.

You are responsible for creating the complete project, installing required dependencies, implementing the architecture, designing the UI, implementing animations, testing the application and polishing the final result.

---

# 1. FIRST: USE THE AVAILABLE AGENT SKILLS

Before implementation, inspect the currently available skills.

The environment contains:

* Superpowers
* Open Agent Hub / Antigravity Skills
* frontend/UI/UX-related skills

Use the appropriate skills automatically.

## Superpowers

Follow a Superpowers-style workflow:

1. Understand the requirements.
2. Inspect the current workspace.
3. Create a design/technical specification.
4. Create an implementation plan.
5. Break the project into logical tasks.
6. Implement incrementally.
7. Review your own work.
8. Test the implementation.
9. Fix issues.
10. Polish the visual result.

Do not blindly start coding.

However, do not get stuck asking me unnecessary questions.

You already have enough information to build the project.

---

# 2. PROJECT MUST BE CREATED FROM SCRATCH

Create a brand-new production-ready Next.js application.

Use:

* Next.js
* TypeScript
* React
* CSS Modules
* SCSS Modules where useful
* modern React architecture
* App Router

IMPORTANT:

Do NOT use Tailwind CSS as the primary styling system.

The primary styling system MUST be:

**CSS Modules**

Example:

```text
Hero.module.scss
Projects.module.scss
Navbar.module.scss
About.module.scss
```

or:

```text
Hero.module.css
Projects.module.css
Navbar.module.css
```

Prefer SCSS Modules if the project benefits from nesting, variables and mixins.

---

# 3. DO NOT SIMPLY COPY AN EXISTING PORTFOLIO

Use this repository as a visual/technical reference:

https://github.com/Giats2498/giats-portfolio

Study its concepts and interaction quality.

Analyze:

* GSAP
* ScrollTrigger
* Three.js
* React Three Fiber
* smooth scrolling
* page transitions
* cursor interactions
* project interactions
* typography
* layout
* motion
* visual hierarchy
* responsive behavior

BUT:

Do NOT copy:

* original developer's identity
* original text
* original personal information
* original branding
* original project information
* original images
* exact visual identity
* exact page content

The result must be an ORIGINAL portfolio for Narmin Gahramanova.

The reference repository is inspiration and technical reference only.

---

# 4. CORE TECHNOLOGY STACK

Use:

* Next.js App Router
* TypeScript
* React
* CSS Modules
* SCSS Modules
* GSAP
* GSAP ScrollTrigger
* Lenis for smooth scrolling if appropriate
* Framer Motion only where it provides real value
* Three.js / React Three Fiber only where appropriate
* next/image
* next/font
* ESLint

Do not add unnecessary dependencies.

Every dependency must have a clear purpose.

---

# 5. PROJECT ARCHITECTURE

Create a clean scalable architecture.

Suggested structure:

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.scss
    not-found.tsx

  components/
    layout/
      Navbar/
      Footer/
      SmoothScroll/

    sections/
      Hero/
      About/
      Experience/
      Skills/
      Projects/
      Certifications/
      Contact/

    ui/
      MagneticButton/
      RevealText/
      CustomCursor/
      SectionHeading/
      ProjectCard/
      Marquee/
      Loader/

    three/
      Scene/
      Background/
      FloatingObject/

  data/
    projects.ts
    skills.ts
    experience.ts
    certifications.ts

  hooks/
    useGsap.ts
    useMediaQuery.ts
    useLenis.ts

  styles/
    variables.scss
    mixins.scss
    typography.scss
    utilities.scss
```

You may modify this architecture if you find a better structure.

Keep components modular and maintainable.

---

# 6. DESIGN DIRECTION

The portfolio must look like a:

**premium creative developer portfolio**

not a traditional CV website.

Visual references:

* Awwwards-level websites
* premium creative agencies
* award-winning developer portfolios
* editorial websites
* modern digital product studios
* sophisticated technology brands

The design should feel:

* premium
* minimal
* bold
* experimental
* technical
* elegant
* modern
* confident
* interactive

Avoid:

* generic Bootstrap layouts
* generic Tailwind templates
* excessive glassmorphism
* excessive gradients
* generic developer illustrations
* boring card grids
* skill percentage bars
* cliché code-background graphics
* unnecessary neon effects
* overly complicated UI

The website should communicate quality through:

* typography
* spacing
* composition
* motion
* interaction
* hierarchy
* detail

---

# 7. COLOR SYSTEM

Create a sophisticated dark-first visual identity.

Use a mostly neutral palette.

Example direction:

* deep black
* charcoal
* off-white
* subtle gray
* one carefully selected accent color

Do NOT overuse the accent color.

Create CSS variables:

```scss
:root {
  --background: ...;
  --foreground: ...;
  --muted: ...;
  --border: ...;
  --accent: ...;
}
```

Make the color system easy to change.

---

# 8. TYPOGRAPHY

Typography is extremely important.

Use next/font.

Choose a premium modern font combination.

Possible directions:

* Geist
* Inter
* Manrope
* Space Grotesk
* DM Sans
* Instrument Sans

Do not use too many fonts.

Use typography hierarchy aggressively.

The hero typography should be visually dominant.

Use:

* large headlines
* compact metadata
* readable body text
* strong project titles
* editorial spacing

---

# 9. HERO SECTION

Create a visually impressive hero.

Content:

# NARMIN GAHRA MANOVA

**Flutter Developer**

Supporting message:

"Building modern digital experiences with React.js and Next.js."

You may improve the wording if you can make it more natural and premium.

Hero should contain:

* oversized typography
* animated text entrance
* subtle motion
* interactive element
* scroll indicator
* location
* current role
* subtle background treatment

Possible visual element:

* interactive WebGL object
* particle system
* abstract 3D geometry
* animated grid
* fluid distortion
* subtle noise

Do not make the hero unnecessarily heavy.

---

# 10. CUSTOM CURSOR

On desktop, implement an elegant custom cursor.

It may have states:

* default
* hover
* link
* project
* drag

Example:

When hovering over a project:

```text
VIEW
PROJECT
```

or another minimal interaction.

Disable or simplify the custom cursor on mobile.

Do not break accessibility.

---

# 11. NAVIGATION

Create a premium navigation.

Items:

* Home
* About
* Experience
* Skills
* Projects
* Contact

Features:

* sticky/fixed navigation
* transparent initial state
* transition on scroll
* active section indicator
* smooth navigation
* mobile menu
* elegant menu animation

Mobile navigation should feel premium, not like a default hamburger.

---

# 12. LOADING EXPERIENCE

Create a short premium loading animation if appropriate.

It should:

* feel intentional
* be fast
* not block users unnecessarily
* respect reduced motion

Example:

```text
RA
01
```

or a minimal progress/typography animation.

Do not make a 5-second intro animation.

---

# 13. ABOUT SECTION

Create a strong editorial About section.

Do not simply paste the CV.

Transform the information into a story.

Use:

* large typography
* short paragraphs
* highlighted keywords
* animated text reveal
* statistics

Potential facts:

```text
2026
Flutter Developer Intern

2025
GreenPay Internship

Flutter
Dart
Provider
```

Do not invent metrics beyond information provided here.

If a metric is uncertain, don't use it.

---

# 14. EXPERIENCE SECTION

Create an interactive experience section.

## ALFAPAY

Flutter Developer Intern

2026 — Present

Baku, Azerbaijan

Description:

Worked on the Aisha Couture mobile application (pre-launch), a real-world e-commerce project. Implemented and improved responsive UI screens using Flutter, applied Provider for state management, integrated REST APIs to fetch and display dynamic data, and collaborated within a development team using Git and GitHub.

Technologies:

* Flutter
* Dart
* Provider
* REST API
* JSON
* Responsive UI
* Git
* GitHub

---

## GREENPAY MMC

Flutter Intern

2025

Baku, Azerbaijan

Description:

Learned Flutter and Dart fundamentals and applied them in practical mini-projects such as a Todo App. Developed mobile UI components, worked with REST APIs, gained experience with responsive design and basic state management, and used Git for version control in a team environment.

Technologies:

* Flutter
* Dart
* REST API
* Responsive UI
* State Management
* Git

---

# 15. SKILLS SECTION

Create an interactive skills section.

Categories:

## Mobile Development

Flutter
Dart
Provider
REST APIs
JSON
Responsive UI Design

## Web Technologies

HTML5
CSS3
Tailwind CSS
JavaScript (ES6+)
React

## Tools

Git
GitHub
Postman

Do NOT use fake percentage bars.

Instead use:

* animated lists
* hover interactions
* typography
* scrolling marquee
* magnetic elements
* category switching

# 16. PROJECTS — MOST IMPORTANT SECTION

Projects should be presented as the visual centerpiece of the portfolio.

Do NOT create fake projects or invent functionality.

Use the real project information available in the CV.

## AISHA COUTURE

Status: Pre-launch

Description:

A real-world e-commerce mobile application developed with Flutter. Narmin worked on implementing and improving responsive UI screens, applied Provider for state management, integrated REST APIs to fetch and display dynamic data, and collaborated with a development team using Git and GitHub.

Technologies:

* Flutter
* Dart
* Provider
* REST API
* JSON
* Responsive UI
* Git
* GitHub

Since the application is pre-launch and no public URL is provided in the CV, do not invent a website URL.

The project presentation may use tasteful abstract/mobile-app preview compositions created with CSS if real screenshots are not available.

Do NOT invent fake project metrics, users, revenue, features, screenshots, URLs or performance statistics.

---

# 17. PROJECT IMAGE STRATEGY

Do not use random stock images.

If real Aisha Couture screenshots are available in the workspace, use appropriate screenshots.

If screenshots are not available, create tasteful abstract mobile-app preview compositions using CSS.

Do NOT invent fake project functionality.

---

# 18. PROJECT DETAIL EXPERIENCE

When clicking the Aisha Couture project, create a sophisticated interaction.

Possible:

* full-screen project overlay
* dedicated project detail section
* modal case study
* animated transition

For the project, show only information supported by the CV:

* overview
* role
* technologies
* responsibilities
* visual preview
* pre-launch status

Do not invent an external project URL.

# 20. CERTIFICATIONS

Create a minimal section:

* FullStack Developer Certificate — Peerstack Academy — 2025
  * HTML, CSS, JavaScript, C, React

Do not invent certifications.

---

# 21. EDUCATION

## B.Sc. Oil and Gas Engineering

Azerbaijan State Oil and Industry University

2020 — 2024

SABAH Groups

GPA: 90/100

Present this in an elegant editorial layout.

---

# 22. CONTACT SECTION

Create a memorable final CTA.

Large headline:

**LET'S BUILD SOMETHING GREAT.**

Supporting text:

"Have an idea, product or project? Let's talk."

Contact:

gahramanovanarmin02@gmail.com

+994 55 895 55 57

LinkedIn:

https://www.linkedin.com/in/narmin-gahramanova

Include:

* email button
* LinkedIn button
* copy email interaction
* magnetic button
* subtle hover animation

---

# 23. FOOTER

Minimal footer.

Include:

Narmin Gahramanova

Flutter Developer

Baku, Azerbaijan

LinkedIn

Email

Current year dynamically.

---

# 24. LANGUAGES

The CV contains:

Azerbaijani — Native

English — Limited proficiency

You can include language information subtly.

Do not make language proficiency the focus.

# 25. ANIMATIONS

Use GSAP + ScrollTrigger where appropriate.

Create:

* text reveals
* section reveals
* image reveals
* project transitions
* hover animations
* magnetic buttons
* navigation transitions
* smooth scrolling
* parallax
* pinned project sections
* subtle page transitions

Animation should feel:

**slow, elegant, intentional and expensive.**

Avoid:

* excessive bouncing
* random animations
* constant movement
* annoying effects
* animation everywhere

---

# 26. SMOOTH SCROLL

If using Lenis:

Create a reusable SmoothScroll provider/component.

Integrate it correctly with GSAP ScrollTrigger.

Ensure:

* desktop support
* mobile fallback where necessary
* reduced-motion support

---

# 27. THREE.JS / REACT THREE FIBER

Use Three.js only if it genuinely improves the design.

Possible hero visual:

* abstract 3D geometry
* particles
* floating shapes
* interactive wireframe
* digital object

Keep it subtle.

Optimize rendering.

Do not sacrifice performance for visual effects.

---

# 28. RESPONSIVE DESIGN

Design separately for:

* 1440px+
* 1280px
* 1024px
* 768px
* 430px
* 390px
* 360px

Mobile is NOT a smaller desktop.

Create intentional mobile layouts.

For mobile:

* simplify 3D
* reduce animation
* disable custom cursor
* optimize typography
* simplify navigation
* preserve project storytelling

---

# 29. ACCESSIBILITY

Implement:

* semantic HTML
* keyboard navigation
* focus states
* aria labels
* proper buttons
* correct heading hierarchy
* alt text
* color contrast
* reduced motion

Respect:

```text
prefers-reduced-motion
```

---

# 30. SEO

Create proper metadata.

Title:

Narmin Gahramanova — Flutter Developer

Description should naturally mention:

* React.js
* Next.js
* Flutter Developer
* Baku, Azerbaijan

Add:

* Open Graph
* Twitter metadata
* canonical metadata where appropriate
* robots.txt
* sitemap where appropriate
* semantic structure

---

# 31. PERFORMANCE

Target excellent Lighthouse scores.

Optimize:

* images
* fonts
* JavaScript
* animation
* Three.js
* bundle size
* lazy loading
* rendering
* unnecessary re-renders

Use Next.js features correctly.

Do not load heavy libraries on the server unnecessarily.

Use dynamic imports for heavy interactive/3D components when appropriate.

---

# 32. CSS MODULE REQUIREMENT

This is mandatory.

All component-specific styles must use CSS Modules / SCSS Modules.

Example:

```text
Hero.module.scss
Navbar.module.scss
Projects.module.scss
ProjectCard.module.scss
Contact.module.scss
```

Do NOT create one giant CSS file containing the entire application.

Global styles should only contain:

* reset
* variables
* typography
* global utilities
* body
* accessibility

Component styling belongs to CSS Modules.

---

# 33. DARK/LIGHT MODE

If you implement theme switching, make it sophisticated.

Default:

**Dark mode**

Optional light mode.

Do not make theme switching a gimmick.

Persist preference if implemented.

---

# 34. MICRO-INTERACTIONS

Pay attention to tiny details:

* button hover
* link underline
* navigation active state
* project hover
* image scaling
* text reveal
* cursor state
* copy email feedback
* menu transitions
* scroll indicator

These details are extremely important.

---

# 35. DO NOT USE FAKE CONTENT

Never invent:

* employers
* awards
* years of experience
* clients
* project statistics
* revenue
* user counts
* fake testimonials
* fake certifications

Only use the information provided in this prompt and the CV-grounded content above. Do not invent employers, projects, metrics, clients, awards, users, revenue, testimonials, URLs or technical experience.

---

# 36. CONTENT TONE

The writing should feel:

* confident
* concise
* professional
* human
* technically strong

Avoid generic AI phrases such as:

"passionate developer"

"cutting-edge solutions"

"leveraging innovative technologies"

unless genuinely necessary.

The portfolio should sound like a real developer.

---

# 37. FINAL STRUCTURE

The final website should approximately contain:

```text
Loading
↓
Navigation
↓
Hero
↓
About
↓
Experience
↓
Skills
↓
Selected Projects
↓
Education / Certifications
↓
Contact CTA
↓
Footer
```

You can modify the order if UX improves.

---

# 38. BEFORE CODING

First inspect the workspace.

Then determine:

1. Is this an empty workspace?
2. Are there existing files?
3. Are there existing dependencies?
4. Is there an existing Next.js project?
5. Are there existing design skills/components worth reusing?

If empty:

CREATE the complete Next.js project.

If an existing project exists:

Do not destroy it.

Adapt it carefully.

---

# 39. INSTALLATION

If the project is empty, initialize a Next.js application using:

* TypeScript
* App Router
* ESLint
* SCSS support

Then install only necessary dependencies.

Likely dependencies:

```text
gsap
lenis
@react-three/fiber
@react-three/drei
three
```

Use Framer Motion only if genuinely useful.

---

# 40. TESTING

After implementation:

Run:

```bash
npm run lint
```

Run:

```bash
npm run build
```

Fix all errors.

Then run:

```bash
npm run dev
```

Inspect the website.

Check:

* desktop
* tablet
* mobile
* navigation
* animations
* project links
* console errors
* broken images
* layout overflow
* accessibility
* performance

---

# 41. VISUAL QA

This is mandatory.

After building the website, inspect every section.

Ask:

### Hero

Does it immediately look premium?

### Typography

Does the hierarchy feel intentional?

### Navigation

Does it feel like a premium digital product?

### About

Does it tell a story?

### Experience

Does it avoid looking like a CV?

### Skills

Does it feel interactive without being gimmicky?

### Projects

Is this the strongest section?

### Contact

Does the final CTA feel memorable?

### Mobile

Does the website still look premium?

If something looks generic, improve it.

---

# 42. IMPORTANT FINAL RULE

Do not stop after creating a functional website.

A functional website is NOT enough.

Iterate on:

* typography
* spacing
* animation
* composition
* hover states
* transitions
* responsiveness
* visual hierarchy

The final website should feel **designed**, not generated.

The website itself must demonstrate Narmin Gahramanova's frontend development ability.

---

# FINAL OBJECTIVE

Create a portfolio where a recruiter opens the website and immediately thinks:

**"This developer knows Flutter, Dart, mobile UI engineering, state management and API integration."**

Build the entire project.

Do not ask me to create files manually.

Do not ask me to implement components manually.

Do not stop at a plan.

Plan first, then CREATE, IMPLEMENT, TEST and POLISH the complete website.

Use Next.js + TypeScript + CSS Modules as the core architecture.

Make it original.

Make it premium.

Make it fast.

Make it responsive.

Make it memorable.