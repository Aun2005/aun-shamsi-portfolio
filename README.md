# Aun Shamsi — Portfolio

Personal portfolio built with **React, Vite, Tailwind CSS, Framer Motion and Lucide React**.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build
```

## Deploy (Vercel)
Import the repo on Vercel → framework preset **Vite** → build `npm run build`, output `dist`. No env vars needed.

## Editing content
All text, projects, skills and links live in **`src/data/content.js`**:
- **Email:** set `profile.email` to show it in the Contact section (hidden while `null`).
- **Asaaniyat:** add `tech: [...]` and `links: { github, live }` once the team repo/demo URLs are confirmed, and remove `note`.
- **Projects:** order in the array = order on the page. The first is the featured card, the second is the wide card.

## Structure
```
src/
  App.jsx                 page composition
  data/content.js         all content
  components/
    Navbar, Hero, NeuralVisual, About, Projects, ProjectCard, ProjectVisual,
    Skills, CurrentlyExploring, Experience, Education, GitHubActivity, Contact, Footer
    ui.jsx                Reveal animation, section header, brand icons
    icons.js              explicit Lucide icon map (keeps the bundle small)
```

## Notes
- **GitHub section** calls the public GitHub API in the browser, caches it in sessionStorage for 30 min,
  and falls back to a profile link if the API is rate-limited or unreachable. No stats are hard-coded.
- **No contact form** is included because there is no email backend; contact is via LinkedIn/GitHub (and email when added).
- Animations respect `prefers-reduced-motion`.
