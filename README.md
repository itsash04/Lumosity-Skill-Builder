# Lumosity Skill Builder — Next.js Portfolio

A responsive UX / Educational Technology case study by Aishwaryaa Shree Muralitharan.

## Stack

- Next.js App Router
- React client components for interactions
- Next.js Route Handler at `/api/project`
- Vercel-ready deployment configuration
- Local high-resolution image assets in `public/images`

## Included interactions

- Sticky section navigation and reading-progress indicator
- Animated section reveals with reduced-motion support
- Interactive four-stage learning path
- Mini Memory Matrix recall round
- Filterable image gallery
- Full-size image lightbox with previous / next controls and keyboard support
- Embedded YouTube research and usability-test videos
- Native share / copy-link action
- Responsive layout for desktop, tablet and mobile

## Local development

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Run a production build locally with:

```bash
npm run build
npm run start
```

## Deploy to Vercel

### Option A — GitHub import (recommended)

1. Create a new repository on GitHub named `lumosity-skill-builder-portfolio`.
2. Upload the contents of this folder to the repository root (not the containing folder).
3. Sign in to https://vercel.com with the same GitHub account.
4. Choose **Add New → Project**, import `lumosity-skill-builder-portfolio`, and select **Deploy**.
5. Vercel automatically detects Next.js. Keep the defaults: framework `Next.js`, build command `next build`, output directory `.next`, and install command `npm install`.
6. No environment variables or database credentials are required for this portfolio.

Vercel will assign a public `*.vercel.app` URL. The Git integration can automatically deploy later pushes to the production branch.

### Option B — Vercel CLI

From this folder, after installing dependencies:

```bash
npm install
npm install --global vercel
vercel login
vercel --prod
```

Follow Vercel's prompts to link the project to your account.

## Full-stack note

The project uses the Next.js App Router with server-rendered page metadata and a server-side Route Handler at `/api/project`. Interactive galleries, video playback, navigation, sharing, and the memory-game demo run in client components. The project deliberately does not claim to store user submissions or use a database; a persistent feedback store would need a separately configured database and credentials.

## Hosting note

Vercel Hobby is currently a free plan for personal, non-commercial projects. Its availability, included usage, limits, and service terms can change; no hosting provider can promise that a website will exist forever. Keep this Git repository as your portable source of truth and export/backup the assets so the site can be redeployed elsewhere if hosting terms change.

## Project links

- Final Figma prototype: https://www.figma.com/design/Z8axizLikyb6DsgqiCmLXl/Lumosity-Skill-Builder-Prototype?node-id=0-1&t=yqUVPPimatLgqglF-1
- Early HTML prototype: https://wrong-orange-owe6v7lo.edgeone.dev/


## Brand asset

The header and footer use the official Lumosity gradient wordmark from Lumosity's public press resources: https://www.lumosity.com/assets/press/logos/lumosity-gradient-transparent.svg. It is displayed only to identify the product being studied. This is an independent academic redesign and is not affiliated with or endorsed by Lumos Labs. The project does not present Skill Builder as an official Lumosity feature.
