# InterviewHelper

InterviewHelper is a customizable interview study plan tracker that runs entirely in your browser. Build and tailor your own study plan, track progress across topics, log practice sessions, and stay consistent with goal and streak tracking — no backend or sign-up required.

## Features

- **Dashboard** – At-a-glance view of overall progress, active sprint status, category cards, activity feed, and streak badges
- **Customizable Study Plan** – Organize your preparation into sprints and shape the curriculum around the topics you want to focus on
- **Topics Tracker** – Browse topics (Data Structures, Algorithms, System Design, Behavioral, etc.) and mark subtopics as *not started*, *in progress*, or *completed*
- **Practice Log** – Record individual practice sessions with notes and filter by topic or date
- **Goals & Streaks** – Set daily and weekly practice goals, track streaks, and view a streak calendar to stay on track

## Getting Started Locally

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later (includes npm)

### Install and run

```bash
# 1. Clone the repository
git clone https://github.com/c20chin/InterviewHelper.git
cd InterviewHelper

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. The app hot-reloads on every file save.

### Other useful commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Type-check and produce a production build in `dist/` |
| `npm run preview` | Serve the production build locally for a final check |
| `npm run lint` | Run ESLint across the entire codebase |

> **No environment variables are needed.** All data is persisted in the browser's `localStorage`.

## Customising the App

### Adding or editing study topics

Edit **`src/data/defaultTopics.ts`** to add, remove, or rename topic categories and their subtopics. Each category follows this shape:

```ts
{
  id: 'my-category',          // unique slug
  name: 'My Category',        // display name
  description: 'What it covers',
  subtopics: [
    { id: 'mc-item-1', name: 'Item 1', status: 'not_started', notes: '' },
  ],
}
```

### Modifying the study plan

Edit **`src/data/studyPlan.ts`** to adjust sprints, their duration, and the topics covered in each sprint. The study plan is the structured curriculum shown on the Study Plan page.

### Changing the default goals

Open **`src/context/AppContext.tsx`** and update the initial state for `dailyGoal` and `weeklyGoal` to change the default practice targets.

### Styling

The project uses [Tailwind CSS v4](https://tailwindcss.com/). Utility classes can be applied directly in JSX. To extend the theme (colours, spacing, fonts, etc.) add a `tailwind.config.js` at the project root, or use the `@theme` directive in a CSS file loaded by Vite.

### Project layout

```
src/
├── components/     # Reusable UI components grouped by feature
├── context/        # Global state (AppContext)
├── data/           # Static seed data (topics, study plan)
├── hooks/          # Custom React hooks
├── pages/          # Top-level page components
├── types/          # TypeScript type definitions
└── utils/          # Helper functions (dates, progress, storage)
```
