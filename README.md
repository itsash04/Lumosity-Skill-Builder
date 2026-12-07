# Lumosity Skill Builder — UX / Educational Technology Portfolio

A responsive, interactive case-study website documenting **Aishwaryaa Shree Muralitharan’s individual Skill Builder feature** for the *Component Skills* challenge in an Educational Technology course.

The project explores how Lumosity’s **Memory Matrix** activity could teach the smaller skills that support spatial-memory performance, rather than relying on repeated gameplay alone. The proposed five-minute lesson teaches **spatial grouping** and **spatial mapping** through a sequence of observation, organization, supported practice, and independent recall.

> **Project status:** This repository contains the Next.js source code and project assets. It is prepared for deployment to Vercel, but the repository itself does not prove that a production deployment has completed. Deploy it through a connected GitHub repository or the Vercel CLI and verify the resulting URL.

---

## Contents

- [Project overview](#project-overview)
- [The design problem](#the-design-problem)
- [Research and design process](#research-and-design-process)
- [The Skill Builder concept](#the-skill-builder-concept)
- [What's in the website](#whats-in-the-website)
- [Repository structure](#repository-structure)
- [Technology and architecture](#technology-and-architecture)
- [Project assets](#project-assets)
- [Run locally](#run-locally)
- [Deploy to Vercel](#deploy-to-vercel)
- [Customize the portfolio](#customize-the-portfolio)
- [API endpoint](#api-endpoint)
- [Known scope and limitations](#known-scope-and-limitations)
- [Project links and recordings](#project-links-and-recordings)
- [Brand and attribution](#brand-and-attribution)

---

## Project overview

| Item | Details |
|---|---|
| Project | Lumosity Skill Builder |
| Author | Aishwaryaa Shree Muralitharan |
| Project type | UX / Educational Technology case study |
| Course challenge | Component Skills |
| Existing activity | Memory Matrix |
| Proposed lesson duration | Approximately 5 minutes |
| Component skills | Spatial grouping and spatial mapping |
| Primary learner persona | Alex Morgan, 20, college student |
| Framework | Next.js App Router + React |
| Hosting target | Vercel |

This is an **individual feature case study** within a larger group project. The affinity diagram shown on the website is a shared team research artifact; it is identified as such in the portfolio. The other explanations, prototype sequence, and feature narrative focus on Aishwaryaa’s Skill Builder contribution.

## The design problem

Memory Matrix asks players to observe and remember the locations of highlighted tiles. Performance depends on several smaller abilities working together: noticing positions, recognizing spatial relationships, organizing nearby tiles into patterns, using spatial references, and accurately recalling the locations.

The design opportunity is to make those component skills visible and teachable. Skill Builder introduces a short learning experience before or alongside the full game, so the learner can understand and practise strategies instead of depending entirely on trial and error.

### Learner persona: Alex Morgan

Alex is a 20-year-old college student who uses mobile apps during study breaks and free time. She enjoys puzzles and casual games, prefers short experiences, and values clear instructions, useful feedback, flexibility, and a sense of progress. The design therefore emphasizes a short lesson, visual examples, supportive hints, progressive challenge, and a return to independent play.

## Research and design process

The website presents the project as a progression from research to prototype testing:

1. **Initial contextual inquiry:** three college students played existing Lumosity activities while their approaches and difficulties were observed and discussed.
2. **Concept feedback:** the Skill Builder idea and early sketches were shared with the participants. Feedback informed the need for demonstrations, more practice, optional strategies, progressively harder patterns, positive reinforcement, and meaningful results.
3. **Affinity diagramming:** findings were grouped into shared themes. Themes most relevant to Skill Builder included learning support and strategy development, feedback and self-reflection, and game variety / difficulty.
4. **Low-fidelity design:** sketches and storyboards introduced the home-screen entry point, lesson path, strategy examples, guided practice, and completion.
5. **Mid-fidelity prototype:** a grayscale clickable prototype was used to examine the learning sequence and navigation before visual refinement.
6. **High-fidelity prototype and testing:** the later design introduced a more complete visual system and additional interactions. Two users evaluated the subsequent prototype; the recorded feedback exposed details involving tile transitions, a duration slider, controls, validation, hint counts, and adaptive guidance.

### Design inspirations

The case study describes these learning and design principles:

- **Vygotsky’s Sociocultural Theory:** the Zone of Proximal Development (ZPD) and scaffolding inform the move from supported work to independent recall.
- **Spatial grouping:** recognize nearby tiles as meaningful shapes or chunks.
- **Spatial mapping:** use rows and columns as reference points for remembering tile locations.
- **Cognitive load:** chunking locations can reduce the burden of remembering isolated positions.
- **Worked examples:** demonstrate a strategy before asking the learner to apply it.
- **Retrieval practice:** ask the learner to reconstruct the pattern after it disappears.
- **Progressive challenge:** gradually increase the difficulty of practice.
- **Multimedia learning:** keep explanations close to relevant visual examples.
- **Actionable feedback:** explain what the learner can try next, not only whether an answer was correct.

## The Skill Builder concept

The core experience is a five-minute micro-lesson that introduces two component skills:

1. **Spatial grouping** — recognize nearby tiles as a pattern, such as a pair, square, or L-shape.
2. **Spatial mapping** — use row and column references to locate and remember tiles.

The lesson follows four learning stages:

| Stage | Learner activity | Instructional purpose |
|---|---|---|
| Observe | Inspect the highlighted tile locations | Notice the pattern before it disappears |
| Organize | Identify shapes and row / column anchors | Form meaningful groups and references |
| Practice with hints | Rebuild a new pattern with optional support | Apply strategies with scaffolding and feedback |
| Try independently | Recall a new pattern without hints | Demonstrate independent use of the strategies |

The concept also includes results, a Reflection Coach, and Community Tips to support reflection and peer strategy sharing.

## What's in the website

The main page is a visual case study with these sections:

- **Overview:** project introduction, context, design opportunity, and project details.
- **Background and pain points:** the Memory Matrix problem space and Alex Morgan persona.
- **UX research:** contextual inquiry, participant feedback, affinity-diagram themes, and linked recordings.
- **Design inspirations:** learning theory, component-skill analysis, and instructional principles.
- **Prototyping:** early concepts, Hollywood storyboard, interface storyboard, mid-fidelity screens, and high-fidelity screens.
- **Interactive concept demo:** a small 4 × 4 tile-recall exercise that demonstrates an observe-and-recall interaction.
- **User testing:** two rounds of prototype feedback and the refinement directions recorded in the case study.
- **Final prototype:** a direct link to the Figma prototype.

### Interactive features

- Sticky navigation with active-section highlighting.
- Reading-progress indicator.
- Scroll-triggered section reveals, with reduced-motion preferences respected.
- Responsive mobile navigation.
- Four-stage interactive learning-path selector.
- Mini Memory Matrix recall demo with a three-second preview, tile selection, answer checking, hint toggle, clear, retry, and reset actions.
- Filterable design-artifact gallery.
- Full-size image lightbox with previous / next navigation, close action, and keyboard controls (`Escape`, `ArrowLeft`, and `ArrowRight`).
- Video modal with embedded YouTube playback and a link to open the recording on YouTube.
- Native share action where supported, with clipboard fallback.

The mini-demo is an **illustrative educational interaction**, not the complete Lumosity Memory Matrix game and not a replacement for the Figma prototype.

## Repository structure

```text
lumosity-nextjs-vercel/
├── app/
│   ├── api/
│   │   └── project/
│   │       └── route.js       # Read-only project metadata API
│   ├── globals.css            # Global styles, palette, typography, responsive rules
│   ├── icon.svg               # Next.js browser-tab icon
│   ├── layout.js              # Root layout, metadata, viewport, favicon references
│   ├── page.js                # Home page entry point
│   └── robots.js              # Robots.txt rules
├── components/
│   └── PortfolioExperience.jsx # Main interactive portfolio experience
├── public/
│   ├── favicon.svg            # Public favicon copy
│   └── images/                # Persona, research, storyboard, and prototype images
├── .gitignore
├── next.config.mjs            # Next.js configuration and image formats
├── package.json               # Scripts, dependencies, Node.js requirement
├── vercel.json                # Vercel framework declaration
├── DEPLOY_TO_VERCEL.md        # Short deployment walkthrough
└── README.md                  # This file
```

### Important files

| File | Responsibility |
|---|---|
| `app/page.js` | Renders the portfolio experience on the home route. |
| `components/PortfolioExperience.jsx` | Contains the main page content, artifact data, video data, navigation state, gallery, lightbox, video modal, and Memory Matrix demo. |
| `app/globals.css` | Defines the orange / coral / cream / navy design system, layout, responsive breakpoints, animation, and reduced-motion behavior. |
| `app/layout.js` | Defines site metadata, SEO / social preview metadata, viewport settings, and favicon metadata. |
| `app/api/project/route.js` | Exposes a read-only JSON summary of the project. |
| `app/robots.js` | Allows crawlers to access the site. |
| `public/images/` | Stores image assets served directly by Next.js. |
| `app/icon.svg`, `public/favicon.svg` | Provide the custom Memory Matrix-inspired browser-tab icon. |

## Technology and architecture

- **Next.js App Router** — application routing, root layout, page rendering, metadata, and the API Route Handler.
- **React** — stateful client-side interactions for the navigation, gallery, modals, learning-path selector, and tile-recall demo.
- **Next.js Image** — responsive image rendering and image optimization for portfolio media.
- **CSS** — custom design system, responsive layouts, hover and reveal effects, and reduced-motion handling.
- **Vercel** — intended deployment platform.

### Package versions and requirements

The project manifest currently specifies:

- Next.js: `^16.4.0`
- React: `^19.3.0`
- React DOM: `^19.3.0`
- Node.js: `20.9` or newer

Only the dependencies listed in `package.json` are required. No database, authentication provider, or environment variables are configured for the portfolio as delivered.

## Project assets

All primary project images are stored locally under `public/images/` and referenced using paths such as `/images/affinity-diagram.jpg`.

| File | Use in the portfolio |
|---|---|
| `alex-morgan-persona.png` | Alex Morgan learner persona |
| `affinity-diagram.jpg` | Shared team affinity diagram / research synthesis |
| `early-sketch-home-roadmap.png` | Early home-screen and lesson-roadmap concepts |
| `early-sketch-examples.png` | Early worked-example and guided-practice sketches |
| `lowfi-storyboard-screens.png` | Low-fidelity sequence of the learner experience |
| `hollywood-storyboard.png` | Learner-story storyboard |
| `interface-storyboard.png` | Screen-by-screen interface storyboard |
| `midfi-screens.png` | Mid-fidelity prototype screens |
| `hifi-learning-flow.png` | High-fidelity lesson flow and practice screens |
| `hifi-reflection-community.png` | Results, Reflection Coach, and Community Tips screens |

When replacing an image, keep the filename the same where possible. If the filename changes, update the relevant `src` in the `galleryItems` array and any page-level `<Image>` usage inside `components/PortfolioExperience.jsx`. Keep the corresponding `width` and `height` values aligned with the new asset dimensions to preserve layout stability.

## Run locally

### Requirements

- Node.js 20.9 or newer
- npm
- A terminal in the project root (the directory containing `package.json`)

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Create and run a production build

```bash
npm run build
npm run start
```

The production server uses the build generated by `npm run build`.

## Deploy to Vercel

The recommended deployment method for this Next.js application is to import the repository into Vercel. This supports the App Router and the `/api/project` Route Handler.

### Option A — GitHub import (recommended)

1. Create a repository named `lumosity-skill-builder-portfolio` on GitHub.
2. Upload the **contents of the project folder** to the repository root. The root should directly contain `package.json`, `app/`, `components/`, and `public/`.
3. Open [https://vercel.com/new](https://vercel.com/new) and sign in.
4. Import the GitHub repository.
5. Confirm that Vercel detects **Next.js** and that the project root is the directory containing `package.json`.
6. Keep the default Next.js build settings and click **Deploy**.
7. After deployment succeeds, open the assigned `*.vercel.app` URL and verify the page, images, API route, and Figma / video links.

After GitHub integration is enabled, pushes to the configured production branch can trigger new deployments automatically.

### Option B — Vercel CLI

Run these commands from the project root:

```bash
npm install
npm run build
npm install --global vercel
vercel login
vercel --prod
```

Follow the prompts to authorize the Vercel account and link the local project.

### Deployment checks

After the first deployment, check:

- `/` — the portfolio loads and the local images render.
- `/api/project` — the project metadata endpoint returns JSON.
- The Figma button opens the intended prototype.
- The video cards open the expected recordings.
- The gallery filters, image viewer, navigation, and mini-demo work at desktop and mobile widths.

Vercel Hobby is a free plan for personal, non-commercial use subject to the provider’s current limits and terms. No hosting provider can promise literal permanent availability. Keep the Git repository and a local ZIP backup so the project can be redeployed to another compatible host if needed.

## Customize the portfolio

### Update written content

Most visible case-study copy is written directly in `components/PortfolioExperience.jsx`. Search for the relevant section heading or paragraph and edit the text in place.

### Update gallery items

The `galleryItems` array near the top of `components/PortfolioExperience.jsx` controls the gallery title, image path, description, category, alternative text, and image dimensions. Keep the `category` values consistent with the gallery filters.

### Update video recordings

The `videos` array near the top of `components/PortfolioExperience.jsx` stores each recording’s title, subtitle, YouTube video ID, and type. To add a recording, add a new object to this array. The modal builds an embed URL using `youtube-nocookie.com`.

Current recordings:

| Recording | YouTube URL |
|---|---|
| Contextual inquiry — Participant 1 | https://youtu.be/FvKZkwmPySI |
| Contextual inquiry — Participant 2 | https://youtu.be/mWBYjUIfevk |
| Contextual inquiry — Participant 3 | https://youtu.be/icZjFDlqtdc |
| Mid-fidelity prototype walkthrough | https://youtu.be/PoQvnwRxt2M |
| Subsequent prototype test — User 1 | https://www.youtube.com/watch?v=Gs3bBn8_0CU |
| Subsequent prototype test — User 2 | https://www.youtube.com/watch?v=_Ejh-QgwHjQ |

Make sure each video is available to the intended audience and that its sharing permissions allow playback or viewing.

### Update the Figma prototype link

The Figma URL is defined as `FIGMA_URL` near the top of `components/PortfolioExperience.jsx`. The project metadata route also contains a `prototypeUrl` value in `app/api/project/route.js`. Update both locations if the prototype URL changes.

### Update styling and branding

- Main palette, typography, responsive layout, and animations: `app/globals.css`.
- Page title, description, social cards, and favicon metadata: `app/layout.js`.
- Browser-tab icon: `app/icon.svg` and `public/favicon.svg`.
- Lumosity logo: the `LUMOSITY_LOGO_URL` constant and `LumosityBrand` component in `components/PortfolioExperience.jsx`.

The official Lumosity gradient wordmark is loaded from Lumosity’s public press-resource URL. If the remote image cannot load, the component falls back to a text wordmark. The favicon is a separate custom tile-grid icon, not an official Lumosity logo.

## API endpoint

The project includes one read-only Next.js Route Handler:

```text
GET /api/project
```

It returns a JSON summary containing:

- Project name and author
- Project type and challenge
- Core activity and proposed lesson duration
- Component skills
- Learning stages
- Final Figma prototype URL

The endpoint uses cache headers (`s-maxage=300`, `stale-while-revalidate=600`). It is a static project-metadata endpoint; it does not write data or connect to a database.

## Known scope and limitations

- This is a portfolio / case-study website, not the production Lumosity application.
- The Memory Matrix mini-demo is a small fixed-pattern educational illustration. It is not the complete game, a full adaptive learning engine, or an official Lumosity feature.
- The site does not include user accounts, a database, persistent game scores, analytics storage, or a contact / feedback submission backend.
- The API endpoint returns project metadata only.
- Research and usability-test recordings are embedded from YouTube. Their playback depends on the videos remaining available and their sharing settings.
- The official Lumosity wordmark is loaded from a remote asset URL; a text fallback is included if the remote logo cannot be loaded.
- The site is designed to work as a responsive portfolio, but every interaction and deployment should be checked in the target browsers before academic submission.

## Project links and recordings

- **Final Figma prototype:** [Open the Skill Builder prototype](https://www.figma.com/design/Z8axizLikyb6DsgqiCmLXl/Lumosity-Skill-Builder-Prototype?node-id=0-1&t=yqUVPPimatLgqglF-1)
- **Early HTML prototype:** [Open the early prototype](https://wrong-orange-owe6v7lo.edgeone.dev/)

The six research / prototype recordings are listed in [Update video recordings](#update-video-recordings).

## Brand and attribution

Lumosity and the Lumosity logo are referenced to identify the existing product that the academic redesign studies. The official gradient wordmark is sourced from Lumosity’s public press resources:

- https://www.lumosity.com/assets/press/logos/lumosity-gradient-transparent.svg

This repository documents an **independent academic redesign**. It is not affiliated with, sponsored by, or endorsed by Lumos Labs. The proposed Skill Builder feature is a student design concept, not an official Lumosity product or release.

---

## Maintainer notes

- Keep the source repository as the canonical project copy.
- Keep original high-resolution image files in `public/images/`.
- Update both the UI content and `/api/project` metadata when project facts or the Figma URL change.
- Run `npm run build` before deploying production changes.
- Keep a ZIP backup of the complete project.
