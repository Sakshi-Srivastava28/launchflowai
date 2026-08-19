# LaunchFlow AI

LaunchFlow AI is an AI product-development workspace that helps developers, product managers, and startup teams turn an idea into a structured execution plan.

## Features

- AI-driven product requirements generation
- Smart task breakdown for engineering
- Interactive product roadmaps
- Progress intelligence and visual tracking
- Living documentation and team alignment

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Lucide React (Icons)
- Framer Motion (Animations)

## Getting Started

### GitHub Authentication

To run this project locally, you must configure GitHub OAuth:

1. Create a [GitHub OAuth App](https://github.com/settings/developers).
2. Set the **Homepage URL** to `http://localhost:3000`.
3. Set the **Authorization callback URL** to `http://localhost:3000/api/auth/callback/github`.
4. Copy `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```
5. Add your generated `Client ID`, `Client Secret`, and a random `AUTH_SECRET` to `.env.local`.

Never commit your `.env.local` file containing real secrets.

### Installation

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Build

To create a production build, run:

```bash
npm run build
```

## Deployment & Production Authentication

When deploying (e.g., to Vercel), remember to configure your environment variables in the production hosting dashboard. 
You will also need to update the GitHub OAuth App callback URL to match your production domain:
`https://your-production-domain.com/api/auth/callback/github`

## Design Decisions

See `DECISIONS.md` for a comprehensive breakdown of the design and architectural choices made during the creation of this landing page.

## AI Usage

This project was built with AI assistance for bootstrapping the standard Next.js application structure, generating the React components with Tailwind CSS utility classes, and crafting the placeholder text based on the assignment prompt. The design decisions, component structuring, responsive layouts, accessibility enhancements, and interactive implementations were directed and verified by the developer to ensure they meet the "premium, Product-Hunt-quality" requirement.
