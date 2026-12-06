# Lumosity Skill Builder — UX / Educational Technology Portfolio

A responsive, interactive case-study website documenting **Aishwaryaa Shree Muralitharan's** individual Skill Builder feature for the Component Skills challenge in an Educational Technology course.

The project explores how Lumosity's **Memory Matrix** activity could teach the smaller skills that support spatial-memory performance, rather than relying on repeated gameplay alone.

The proposed five-minute lesson teaches two component skills:
- Spatial grouping
- Spatial mapping

Learners develop these skills through observation, organization, supported practice, and independent recall.

---

## Project Overview

| Attribute | Details |
|---|---|
| Project | Lumosity Skill Builder |
| Author | Aishwaryaa Shree Muralitharan |
| Project Type | UX / Educational Technology Case Study |
| Course Challenge | Component Skills |
| Existing Activity | Memory Matrix |
| Proposed Lesson Duration | Approximately 5 minutes |
| Component Skills | Spatial Grouping and Spatial Mapping |
| Primary Learner Persona | Alex Morgan, 20, College Student |
| Framework | Next.js App Router + React |
| Hosting Target | Vercel |

This is an individual feature case study within a larger group project. The affinity diagram presented on the website is a shared team research artifact. The remaining feature narrative, research explanations, prototype progression, and design decisions focus on my individual Skill Builder contribution.

---

## 1. The Design Problem

Memory Matrix asks players to observe and remember the locations of highlighted tiles.

However, successful performance depends on several smaller abilities working together:

- Noticing tile positions.
- Recognizing spatial relationships.
- Organizing nearby tiles into patterns.
- Using rows and columns as spatial references.
- Accurately recalling the highlighted locations.

The design opportunity is to make these component skills visible and teachable.

Instead of relying entirely on repetition and trial and error, Skill Builder introduces a short learning experience that explains and demonstrates strategies before learners attempt the full game independently.

### Learner Persona: Alex Morgan

Alex Morgan is a 20-year-old college student who uses mobile applications during study breaks and free time.

She enjoys puzzles and casual games and prefers short, engaging experiences. She values:

- Clear and easy-to-follow instructions.
- Useful feedback on performance.
- Flexibility and personalization.
- Guidance when an activity is unfamiliar.
- A sense of achievement and measurable progress.

The design therefore emphasizes short lessons, visual examples, supportive hints, progressive challenges, and a return to independent play.

---

## 2. UX Research and Design Process

The project developed through multiple stages of research, ideation, prototyping, and usability testing.

### 2.1 Initial Contextual Inquiry

Initial contextual inquiries were conducted with three college students.

Participants played existing Lumosity activities while their approaches, difficulties, and interactions were observed and discussed.

The purpose was to understand:
- How users approached existing cognitive games.
- Where they encountered difficulties.
- Whether breaking complex activities into smaller component skills would help.
- What kinds of guidance and feedback they expected.

### 2.2 Concept Feedback

The proposed Skill Builder concept and early sketches were shared with the participants.

Their feedback highlighted the importance of:

- Visual demonstrations and worked examples.
- Harder and progressively challenging practice grids.
- Optional hints and strategy explanations.
- Opportunities for learners to develop their own strategies.
- Positive reinforcement and meaningful results.
- Asking learners which strategies helped them most.

These observations informed the subsequent design iterations.

### 2.3 Affinity Diagramming

Research observations from the group were organized into an affinity diagram to identify recurring problems, shared themes, and possible design opportunities.

The identified themes included:

1. Learning Support and Strategy Development.
2. Feedback, Results and Self-Reflection.
3. Game Variety, Choice and Difficulty.
4. Onboarding and Prior Knowledge.
5. Motivation, Rewards and Social Connection.
6. User Interface and Usability.
7. Access, Paywall and Affordability.

For my individual Skill Builder feature, the most relevant findings were learning support, strategy development, progressive difficulty, and actionable feedback.

### 2.4 Low-Fidelity Design

Initial sketches and storyboards explored:
- The Skill Builder entry point on the Lumosity home screen.
- A lesson overview and learning roadmap.
- Strategy demonstrations.
- Guided practice with hints.
- Independent recall and lesson completion.

### 2.5 Mid-Fidelity Prototype

A grayscale clickable HTML prototype was developed to examine the learning sequence and navigation before visual refinement.

### 2.6 High-Fidelity Prototype and Testing

The later prototype introduced a more complete visual system, additional interactions, results, a Reflection Coach, and Community Tips.

Two users evaluated the subsequent prototype. Their feedback highlighted issues involving tile transitions, the duration slider, button interactions, answer validation, hint counts, and adaptive guidance.

---

## 3. Design Inspirations

The instructional approach was informed by learning theories and cognitive design principles.

### Vygotsky's Sociocultural Theory

The primary theoretical foundation was Vygotsky's Sociocultural Theory.

Two concepts were particularly important:

**Zone of Proximal Development (ZPD)**

The lesson identifies what a learner can accomplish independently and provides support for tasks that are slightly beyond their current ability.

**Scaffolding**

Worked examples, demonstrations, and hints provide temporary support. As the learner becomes more capable, the amount of assistance gradually decreases.

### Component Skill Analysis

Memory Matrix was decomposed into two component skills.

**1. Spatial Grouping**

Recognizing nearby tiles as meaningful shapes or chunks, such as:
- Pairs.
- Squares.
- L-shaped patterns.

**2. Spatial Mapping**

Using rows and columns as reference points to locate and remember tile positions.

### Additional Learning and Design Principles

- **Cognitive Load:** Grouping locations can reduce the burden of remembering isolated positions.
- **Worked Examples:** Demonstrating a strategy before asking learners to apply it.
- **Retrieval Practice:** Reconstructing the pattern after the highlighted tiles disappear.
- **Progressive Challenge:** Gradually increasing practice difficulty.
- **Multimedia Learning:** Keeping visual explanations close to the relevant examples.
- **Actionable Feedback:** Explaining what the learner can try next rather than only indicating whether an answer was correct.

---

## 4. The Skill Builder Concept

Skill Builder is designed as an approximately five-minute micro-lesson that teaches spatial grouping and spatial mapping.

### Learning Objectives

By the end of the lesson, learners should be able to:

1. Identify and organize highlighted locations into recognizable spatial patterns.
2. Apply spatial grouping and row-column mapping strategies to recall locations on a new 4 × 4 grid.

### Four Learning Stages

| Stage | Learner Activity | Instructional Purpose |
|---|---|---|
| Observe | Inspect highlighted tile locations | Notice the pattern before it disappears |
| Organize | Identify shapes and row/column anchors | Form meaningful groups and references |
| Practice with Hints | Rebuild a new pattern with optional support | Apply strategies with scaffolding and feedback |
| Try Independently | Recall a new pattern without hints | Demonstrate independent use of the strategies |

The concept also includes:

- Results and progress tracking.
- Reflection Coach.
- Community Tips.
- Strategy demonstrations.
- Progressive practice challenges.

These elements encourage reflection, independent learning, and peer strategy sharing.

---

## 5. What's in the Website?

The website is a visual UX case study documenting the complete design process.

### Main Sections

| Section | Description |
|---|---|
| Overview | Project introduction, context, design opportunity, and project details |
| Background and Pain Points | Memory Matrix problem space and Alex Morgan persona |
| UX Research | Contextual inquiry, participant feedback, and affinity diagramming |
| Design Inspirations | Learning theory, component-skill analysis, and instructional principles |
| Prototyping | Early concepts, storyboards, mid-fi screens, and high-fi screens |
| Interactive Concept Demo | A small 4 × 4 tile-recall exercise |
| User Testing | Prototype feedback and documented design iterations |
| Final Prototype | Direct access to the Figma prototype |

---

## 6. Interactive Features

The portfolio includes several interactive elements to make the case study engaging and easy to explore.

### Navigation and Browsing
- Sticky navigation with active-section highlighting.
- Reading-progress indicator.
- Scroll-triggered section reveals.
- Responsive mobile navigation.
- Reduced-motion preferences.

### Interactive Learning Experience
- Four-stage interactive learning-path selector.
- Mini Memory Matrix recall demonstration.
- Three-second pattern preview.
- Tile selection and answer checking.
- Hint toggle.
- Clear selections, retry, and reset actions.

### Visual Experience
- Filterable design-artifact gallery.
- Full-size image lightbox.
- Previous and next image navigation.
- Keyboard controls:
  - Escape to close.
  - Arrow Left to view the previous image.
  - Arrow Right to view the next image.
- Embedded YouTube video player.
- Video playback modal.
- Direct links to open videos on YouTube.
- Native share functionality where supported, with clipboard fallback.

**Note:** The interactive Memory Matrix demonstration is an illustrative educational interaction. It is not the complete Lumosity game, a full adaptive learning engine, or an official Lumosity feature.

---

## 7. Repository Structure

The project follows the Next.js App Router directory structure.

```text
lumosity-nextjs-vercel/
│
├── app/
│   ├── api/
│   │   └── project/
│   │       └── route.js
│   │
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.js
│   ├── page.js
│   └── robots.js
│
├── components/
│   └── PortfolioExperience.jsx
│
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── alex-morgan-persona.png
│       ├── affinity-diagram.jpg
│       ├── early-sketch-home-roadmap.png
│       ├── early-sketch-examples.png
│       ├── lowfi-storyboard-screens.png
│       ├── hollywood-storyboard.png
│       ├── interface-storyboard.png
│       ├── midfi-screens.png
│       ├── hifi-learning-flow.png
│       └── hifi-reflection-community.png
│
├── .gitignore
├── next.config.mjs
├── package.json
├── vercel.json
├── DEPLOY_TO_VERCEL.md
└── README.md
