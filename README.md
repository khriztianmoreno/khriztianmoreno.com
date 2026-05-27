<div align="center">

<!-- Screenshot real del portfolio terminal — sirve también como OG image en producción -->
<img src="public/opengraph-image.jpg" alt="khriztianmoreno — Interactive terminal portfolio. AI Fullstack Engineer · Microsoft MVP · Google Developer Expert · AWS Community Builder" width="100%" style="border-radius:12px" />

<br />
<br />

# `khriztianmoreno.com`

**Interactive terminal-style portfolio** — type commands, explore a career, hire a developer.

[![Live](https://img.shields.io/badge/Live-khriztianmoreno.com-7dd3fc?style=for-the-badge&logo=vercel&logoColor=white)](https://khriztianmoreno.com)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=nextdotjs)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-a3e635?style=for-the-badge)](./LICENSE)

</div>

---

## ✦ Preview

```
┌──────────────────────────────────────────────────────────────┐
│  ●  ●  ●          khriztianmoreno.com — zsh           [dark] │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ██╗  ██╗██╗  ██╗██████╗ ██╗███████╗████████╗██╗  █████╗   │
│  ██║ ██╔╝██║  ██║██╔══██╗╚═╝╚══███╔╝╚══██╔══╝██║ ██╔══██╗  │
│  █████╔╝ ███████║██████╔╝    ███╔╝     ██║   ██║ ███████║  │
│  ██╔═██╗ ██╔══██║██╔══██╗   ███╔╝      ██║   ██║ ██╔══██║  │
│  ██║  ██╗██║  ██║██║  ██║  ███████╗    ██║   ██║ ██║  ██║  │
│  ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝  ╚══════╝   ╚═╝   ╚═╝ ╚═╝  ╚═╝  │
│                                                              │
│  AI Fullstack Engineer · GDE · AWS Builder · 15y exp 🇨🇴    │
│                                                              │
│  ❯ whoami█                                                   │
│                                                              │
│  [ ls ]  [ whoami ]  [ experience ]  [ skills ]  [ hire ]   │
└──────────────────────────────────────────────────────────────┘
```

> A portfolio that runs like a real shell — complete with command history, tab-style autocomplete, a command palette (`⌘K`), dark/light themes, and a virtual filesystem.

---

## ⌨️ Commands

Type any of these directly in the terminal. Hit `Tab` or `↑↓` to navigate history.

### 👤 About

| Command       | Alias | Description                                     |
| ------------- | ----- | ----------------------------------------------- |
| `whoami`      | `bio` | Short personal story                            |
| `experience`  | `cv`  | Career history in `git log` style               |
| `education`   | —     | Degrees & institutions                          |
| `awards`      | —     | Microsoft MVP, GDE, AWS Builder, Cloudinary MDE |
| `communities` | —     | User groups & conferences                       |
| `socials`     | —     | Every social profile link                       |

### 🛠 Skills & Stack

| Command    | Description                                           |
| ---------- | ----------------------------------------------------- |
| `skills`   | Tech proficiency bars (JavaScript, React, Vue, Node…) |
| `stack`    | Current daily-driver stack                            |
| `top`      | Active projects — `ps`-style process table            |
| `uname -a` | Full system / stack info                              |

### 📄 Content

| Command   | Description                                                                     |
| --------- | ------------------------------------------------------------------------------- |
| `blog`    | Opens [blog.khriztianmoreno.com](https://blog.khriztianmoreno.com) in a new tab |
| `resume`  | Downloads `CV_Cristian.pdf`                                                     |
| `hire`    | How to start a project together                                                 |
| `contact` | Best ways to reach out                                                          |

### 🖥 Terminal Utilities

| Command   | Description                     |
| --------- | ------------------------------- |
| `help`    | List every available command    |
| `theme`   | Toggle dark ↔ light mode        |
| `clear`   | Clear the session               |
| `banner`  | Redraw the welcome ASCII banner |
| `alias`   | Show all command shortcuts      |
| `history` | Session command history         |

### 📂 Filesystem Commands

Navigate the virtual filesystem just like a real shell:

```bash
ls                  # list current directory
ls blog/            # list blog posts
cd blog/            # change into a directory
cat README.md       # read a file (runs whoami)
cat experience.log  # read experience log
cat awards.txt      # read awards file
```

**Virtual filesystem tree:**

```
~/
├── blog/           → latest blog posts
├── projects/       → top (active projects)
├── talks/          → communities
├── socials/        → social links
├── skills/         → skill bars
├── README.md       → whoami
├── experience.log  → experience
└── awards.txt      → awards
```

### ⚡ Aliases

| Alias    | Runs     |
| -------- | -------- |
| `bio`    | `whoami` |
| `resume` | `cv`     |
| `stack`  | `skills` |
| `ll`     | `ls`     |
| `ps`     | `top`    |

---

## ⌨️ Keyboard Shortcuts

| Shortcut        | Action                   |
| --------------- | ------------------------ |
| `↑` / `↓`       | Navigate command history |
| `Tab`           | Autocomplete command     |
| `⌘K` / `Ctrl+K` | Open command palette     |
| `Esc`           | Close command palette    |
| `Enter`         | Run command              |

---

## ✦ Feature Highlights

- 🖤 **Dark + Light themes** — inspired by Warp terminal palettes
- 🔍 **Command Palette** (`⌘K`) — fuzzy-search all commands instantly
- 📜 **Session history** — `↑↓` cycles through everything you typed
- 🗂 **Virtual filesystem** — `ls`, `cd`, `cat` work exactly as expected
- ⚡ **JetBrains Mono** — loaded with `display: swap`, zero layout shift
- 📱 **Responsive** — traffic lights hidden on mobile, banner scales with `clamp()`
- 🤖 **Fully typed** — every command, output, and theme key is TypeScript

---

## 🔍 SEO — What's Baked In

This portfolio ships production-grade SEO out of the box:

| Feature                                                      | File                         |
| ------------------------------------------------------------ | ---------------------------- |
| Rich metadata (OG, Twitter, canonical, robots)               | `app/layout.tsx`             |
| **Static OG image** (real terminal screenshot, auto-served)  | `app/opengraph-image.jpg`    |
| OG image alt text                                            | `app/opengraph-image.alt.txt`|
| `robots.txt` — allows all, points to sitemap                 | `app/robots.ts`              |
| `sitemap.xml` — with image sitemaps                          | `app/sitemap.ts`             |
| `manifest.webmanifest` — PWA-ready                           | `app/manifest.ts`            |
| **JSON-LD structured data** — Person + WebSite + ProfilePage | `app/layout.tsx`             |
| `icon.png` + `apple-icon.png` — auto-discovered by Next.js   | `app/`                       |

The OG image is auto-used by both OpenGraph and Twitter Card — Next.js reads the file and generates the `<meta>` tags at build time:

```
https://khriztianmoreno.com/opengraph-image.jpg
```

---

## 🗂 Project Structure

```
.
├── app/
│   ├── layout.tsx                  # Root layout · metadata · JSON-LD
│   ├── page.tsx                    # Mounts the <Terminal /> component
│   ├── globals.css                 # Tailwind base + terminal animations
│   ├── opengraph-image.jpg         # OG image (terminal screenshot) ← auto-discovered
│   ├── opengraph-image.alt.txt     # Alt text for the OG image
│   ├── robots.ts                   # robots.txt
│   ├── sitemap.ts                  # sitemap.xml
│   ├── manifest.ts                 # manifest.webmanifest
│   ├── icon.png                    # Browser favicon
│   └── apple-icon.png              # iOS home screen icon
│
├── components/terminal/
│   ├── Terminal.tsx            # Main shell — state, history, theme
│   ├── CommandPalette.tsx      # ⌘K fuzzy-search overlay
│   ├── Prompt.tsx              # Input row with cursor
│   ├── OutputBlock.tsx         # Renders every CommandOutput variant
│   ├── Banner.tsx              # ASCII art welcome screen
│   ├── Avatar.tsx              # Profile photo chip
│   ├── SkillBar.tsx            # Animated proficiency bar
│   ├── HelpBlock.tsx           # Formatted `help` output
│   ├── Chip.tsx                # Keyboard shortcut / tag chip
│   ├── IconBtn.tsx             # Theme toggle button
│   └── index.ts                # Re-exports
│
├── data/                       # ✏️  Edit these to personalise
│   ├── commands.ts             # All named commands + their output
│   ├── experience.ts           # Career history items
│   ├── skills.ts               # Skill bars + daily stack
│   ├── projects.ts             # `top` process table
│   ├── awards.ts               # Expert / MVP recognitions
│   ├── education.ts            # Degrees
│   ├── communities.ts          # User groups & conferences
│   ├── socials.ts              # Social profile URLs
│   ├── blog-posts.ts           # Latest post filenames
│   ├── aliases.ts              # Command aliases
│   ├── suggested.ts            # Quick-action chips below terminal
│   ├── filesystem.ts           # Virtual ls/cd/cat tree
│   └── history.ts              # Pre-seeded session history
│
├── lib/
│   ├── constants.ts            # CV_PDF, BLOG_URL, SITE_URL
│   └── themes.ts               # Dark / light color palettes
│
└── types/
    └── terminal.ts             # All shared TS types
```

---

## 🚀 Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/khriztianmoreno/khriztianmoreno-nuxt-site.git
cd khriztianmoreno-nuxt-site

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and start typing commands.

### Other scripts

```bash
npm run build   # production build (also pre-renders OG image, sitemap, robots)
npm run start   # serve the production build
npm run lint    # ESLint
```

---

## ✏️ Customisation

All portfolio content lives in the `data/` directory — no component changes needed:

| File                      | What to edit                                |
| ------------------------- | ------------------------------------------- |
| `data/commands.ts`        | `whoami` bio text, contact links, hire copy |
| `data/experience.ts`      | Company, role, dates and notes              |
| `data/skills.ts`          | Skill bars and daily stack list             |
| `data/projects.ts`        | Active projects shown by `top`              |
| `data/awards.ts`          | Expert titles and recognitions              |
| `data/education.ts`       | Degrees and institutions                    |
| `data/communities.ts`     | User groups and conferences                 |
| `data/socials.ts`         | Social profile URLs                         |
| `data/blog-posts.ts`      | Latest blog post filenames                  |
| `data/suggested.ts`       | Quick-action chips below the terminal       |
| `data/filesystem.ts`      | Virtual filesystem tree (ls / cd / cat)     |
| `lib/constants.ts`        | CV PDF URL, blog URL, site URL              |
| `app/opengraph-image.jpg` | OG image (replace with your own screenshot) |
| `app/layout.tsx`          | SEO metadata, JSON-LD schemas               |

---

## 🎨 Tech Stack

<div align="center">

| Layer     | Technology                                                                                       |
| --------- | ------------------------------------------------------------------------------------------------ |
| Framework | [Next.js 16](https://nextjs.org) (App Router · Turbopack)                                        |
| Language  | [TypeScript 5](https://typescriptlang.org)                                                       |
| Styling   | [Tailwind CSS 4](https://tailwindcss.com)                                                        |
| Font      | [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) via `next/font`               |
| OG Image  | Static `opengraph-image.jpg` — auto-served by Next.js App Router                                 |
| Icons     | Auto-discovered `icon.png` / `apple-icon.png`                                                    |
| Deploy    | [Vercel](https://vercel.com)                                                                     |

</div>

---

## 📦 Deploy

The fastest path is one click on Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/khriztianmoreno/khriztianmoreno-nuxt-site)

Or deploy anywhere that runs Node.js — all SEO routes (`/sitemap.xml`, `/robots.txt`, `/opengraph-image.jpg`, `/manifest.webmanifest`) are **statically pre-rendered** at build time.

---

## 🪪 License

MIT © [Cristian Moreno](https://khriztianmoreno.com) — fork it, customise it, ship your own.

---

<div align="center">

Made with `♥` in Medellín, Colombia 🇨🇴

**[khriztianmoreno.com](https://khriztianmoreno.com)** · [@khriztianmoreno](https://twitter.com/khriztianmoreno)

</div>
