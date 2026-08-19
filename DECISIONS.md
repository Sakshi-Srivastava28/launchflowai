# Decisions

## 1. Why this design/technical approach over the obvious alternative you rejected?

I chose **Next.js (App Router) + Tailwind CSS + Framer Motion** instead of a traditional React SPA (like Vite) or a full heavy UI component library (like MUI or Chakra). 

**Why:** The assignment demands a "premium, Product-Hunt-quality landing page" with a "modern AI SaaS" aesthetic (minimal, high-contrast, professional, spacious). Tailwind CSS allows for immediate, highly custom utility-based styling without the bloat and generic look of Bootstrap or Material UI. Next.js provides excellent performance out-of-the-box, ensuring fast load times and SEO-readiness which are critical for an actual SaaS landing page. Framer Motion was selected for the single meaningful micro-interaction (the roadmap generator) and subtle reveal animations because it offers smooth, physics-based animations that feel "premium," unlike choppy CSS transitions.

I explicitly rejected a heavy component library because it usually results in a generic template feel, which contradicts the "Build It Like You Mean It" requirement.

## 2. One trade-off you made under the time limit, and what you would do with a real week.

**Trade-off:** The "Interactive Product Demonstration" (Section 4) and the "Interactive Roadmap" micro-interaction (Section 7) are implemented as self-contained stateful React components with hardcoded simulation logic (timers, predefined steps). They simulate an AI-generation process visually but are entirely frontend smoke-and-mirrors. Also, I skipped a full Dark Mode implementation because creating a truly polished, accessible dual-theme in a short time often leads to visual inconsistencies.

**With a real week:**
1. I would implement a robust backend (perhaps Next.js API routes) to stream actual AI-generated content (using OpenAI/Anthropic APIs) to make the product demo genuinely interactive for any prompt the user enters.
2. I would build a complete, highly-tested Dark Mode using CSS variables and Tailwind's `dark:` modifiers, ensuring perfect contrast ratios for every state.
3. I would add end-to-end testing (Cypress/Playwright) to verify all interactive flows and mobile responsive layouts across a matrix of devices.

## 3. Where did you use AI tools, and what did you personally verify or change afterward?

I used an AI assistant to:
- Generate the initial boilerplate and structure for the Next.js components.
- Scaffold the Tailwind CSS class strings for standard layouts (flexbox, grids).
- Generate the placeholder copy based precisely on the assignment's guidelines (e.g., capability statements instead of fake testimonials).

**What I personally verified and changed:**
- **Visual Hierarchy & Spacing:** I manually adjusted padding, margins, and font sizing to match a "Linear/Vercel" aesthetic (heavy use of negative space, subtle borders, mono fonts for badges).
- **Responsive Behavior:** I verified and tweaked the mobile layout (390px) to ensure no horizontal scrolling, fixing overlapping grid items and adjusting the navigation to a hamburger menu.
- **Micro-interactions:** I specifically crafted the Framer Motion configuration for the roadmap generation to ensure it didn't feel "bouncy" or overly animated, keeping the motion restrained and professional.
- **Accessibility:** I audited semantic tags (using `<section>`, `<nav>`, `<main>`), ensured ARIA labels on buttons, and checked color contrast on the interactive elements.
- **Content Honesty:** I stripped out any hallucinated statistics or fake company logos that the AI initially tried to include in standard landing page templates, enforcing the assignment's rule about honest statements.
