# Sports Rehab Revision

A revision app for three sports rehabilitation modules (RSEC01, RSEC02 and RSEC03). It has:

- practice questions
- flashcards
- planes-and-axes drills
- a timed mock exam
- practical station guides
- palpation guides
- health screening calculators
- SOAP note practice
- professional conversation (viva) practice

Built with React 19 and Vite 7. It runs entirely in the browser, with no backend or accounts. Progress is saved in each visitor's own browser (`localStorage`).

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.19 or newer.

```bash
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

To test the production build:

```bash
npm run build
npm run preview
```

## Deploy to Vercel with GitHub

1. **Put the project on GitHub.**
   - On github.com, click **+**, then **New repository**. Give it a name, choose **Public** or **Private**, and click **Create repository**.
   - Click **uploading an existing file** and drag in everything in this folder **except** `node_modules` and `dist`, if you have them. Click **Commit changes**.
2. **Import it into Vercel.**
   - Sign in at [vercel.com](https://vercel.com) with your GitHub account.
   - Click **Add New…**, then **Project**, and pick the repository.
   - Vercel detects Vite automatically (`vercel.json` also sets it). Leave the settings as they are and click **Deploy**.
3. After about a minute you get a link like `https://your-project.vercel.app`. You can change the name under **Settings**, then **Domains**.

Every new commit to the repository redeploys the site automatically.

## Project structure

```
index.html                 Page shell: title, fonts, root element
vercel.json                Vercel build settings
vite.config.js             Vite + React config; splits the content into its own chunk
public/favicon.svg         Tab icon
src/main.jsx               React entry point
src/App.jsx                Page layout: header, tabs, the ten views, footer
src/components/            Header, Tabs, Footer
src/components/views/      One component per view (Home, Quiz, Cards, Drills, Mock,
                           Practical, Viva, Soap, Palpation, Ranges)
src/engine/app.js          App behaviour: module switching, routing, quiz, flashcards,
                           drills, mock timer, step-order drills, calculators, saving progress
src/data/content.js        All revision content (questions, flashcards, guides, stations)
src/styles.css             All styling, including light and dark themes
```

## How it fits together

React renders the full page layout once. When the app first loads, `startApp()` in `src/engine/app.js` attaches all the interactive behaviour to that layout:

- the module switcher and hash-based navigation (`#quiz`, `#cards` and so on)
- the quizzes, flashcards, drills and mock exam, which are re-rendered as the user works
- the calculators
- keyboard shortcuts: 1–4 to answer, Enter for the next question, Space to flip a card

`App` holds no React state, so React never re-renders over the engine's updates.

## Editing content

All the questions, flashcards and guides are in `src/data/content.js`. The comment above each list shows its row format. For example, a question row is:

```
[area, topic, question, [correct answer, wrong, wrong, wrong], explanation]
```

The correct answer is always first; the app shuffles the options. Save the file and the dev server reloads. Commit to GitHub and Vercel redeploys.
