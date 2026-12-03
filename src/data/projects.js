// Projects shown in the fan (in order, left to right) and in the popup.
//
//   id          unique, used as the React key
//   title       card + popup heading
//   images      screenshots, in order. Put files in public/projects/ and use '/projects/name.webp'.
//               The first one is the card's cover; the popup lets visitors flip through all
//               of them. Leave [] to show a placeholder sketch instead.
//   device      optional: 'phone' for tall mobile screenshots — the popup then shows
//               them side by side (3 per slide) instead of one wide image per slide.
//   description short paragraph shown in the popup
//   github      repo URL, or '' to hide the GitHub link
//   live        optional link to a deployed version (shown as a "Live demo" button)
//   liveNote    optional small note under the buttons, e.g. about slow first loads
//   tags        optional tech chips on the card (first one is highlighted)
//   theme       'dark' or 'light' card style
export const PROJECTS = [
  {
    id: 'hardware-mangement',
    title: 'Hardware Management System',
    images: [
      '/projects/hardware-dashboard.webp',
      '/projects/hardware-purchasing.webp',
      '/projects/hardware-login.webp',
    ],
    description:
      'A Hardware Management System for an SME. It has a functional POS, Invoice, Inventory, Permissions and Auth, and Dashboard.',
    github: 'https://github.com/robroi-neo/Hardware-Management-System',
    live: 'https://hardware-management-system-cuy9.onrender.com/',
    // Render's free tier sleeps when idle, so the first visit can take a while.
    liveNote: 'Hosted on a free server, so the first load can take up to a minute.',
    tags: ['Laravel'],
    theme: 'light',
  },
  {
    id: 'pixel-pal',
    title: 'Pixel Pal',
    images: [
      '/projects/pixel-pal-home.webp',
      '/projects/pixel-pal-guess.webp',
      '/projects/pixel-pal-results.webp',
      '/projects/pixel-pal-leaderboard.webp',
      '/projects/pixel-pal-round.webp',
    ],
    device: 'phone',
    description:
      'A multiplayer guessing game using Pixel art. Can be played up to 8 people.',
    github: 'https://github.com/robroi-neo/pixel-pal',
    tags: ['Flutter', 'Firebase'],
    theme: 'dark',
  },
  {
    id: 'terraria-wiki-chatbot',
    title: 'Terraria Wiki Bot ',
    images: [],
    description: 'A terraria wiki bot using LLM models with RAG capabilities. Deployed in Streamlit.',
    github: 'https://github.com/robroi-neo/terraria-wiki-chatbot',
    tags: ['Ollama', 'Python', 'Streamlit'],
    theme: 'light',
  },
  {
    id: 'tally',
    title: 'Tally',
    images: [
      '/projects/tally-focus.webp',
      '/projects/tally-goals.webp',
      '/projects/tally-profile.webp',
      '/projects/tally-notes.webp',
    ],
    description:
      'A focus tracker built around weekly goals instead of streaks. Set a target, like 10 applications or 10 hours a week, and log it with one tap or Pomodoro blocks. It also has a Sunday review, XP and a profile, and sticky notes over every page. The timer and goals work without an account.',
    github: 'https://github.com/robroi-neo/pomodoro-app',
    live: 'https://tally.robroi.dev/focus',
    tags: ['React', 'TypeScript', 'Supabase'],
    theme: 'dark',
  },
]
