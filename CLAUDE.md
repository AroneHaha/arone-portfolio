# Portfolio: UI rules (Workspace design)

This file is the source of truth for every piece of UI in this project. Read it before building or changing any page, section or component. If a request conflicts with these rules, follow the request for that change and say which rule it breaks; do not quietly drift from the system.

Reference mockup: "1 · Workspace" on the [Portfolio UI proposals canvas](https://claude.ai/artifact/PvJS1EmxxPFtv9Jx6Qfimt#artboard-Main).

---

## 1. Concept

The portfolio is a code workspace. Visitors "open" a developer's project folder: a file tree on the left, tabs across the top, the README as the hero, pinned repositories as the project list, and a terminal panel for contact. The terminal panel closes the page; there is no status bar.

The metaphor is **inspired by** code editors and GitHub, not copied from them:

- Never use VS Code, GitHub or Microsoft logos, Codicons, Octicons, or their exact product layouts and names ("Visual Studio Code", "Copilot", etc.). Draw our own simple stroke icons.
- The metaphor must never cost usability. Everything that looks like editor chrome and is clickable is a real link or button that does what a visitor expects (scroll to a section, open a project). Chrome that does nothing is purely decorative and hidden from assistive tech.

**One memorable thing per section, everything else quiet.** The hero's memorable thing is the giant mono heading with the blue `#`; the projects section relies on clean repo cards; the contact section's single moment is the blinking terminal caret.

---

## 2. Stack and where things live

- React 19 (function components, hooks). Styling is CSS custom properties for tokens plus Tailwind v4 (required by HeroUI); CSS Modules or one stylesheet per component are both fine, but **never hard-code a hex value, font name or spacing number in a component**, including inside Tailwind classes (`bg-[#14171C]`, `p-[18px]`). Use the tokens from section 3.

### 2.1 Component library: HeroUI (`@heroui/react` + `@heroui/styles`)

Always reach for HeroUI first. In order:

1. **HeroUI has the component**: use it (Button, Link, Card, Chip, Tabs, TextField/Input, Tooltip, etc.).
2. **HeroUI has something close**: use that component and adapt it (props, variants, `className`, slots, composing several HeroUI parts) rather than writing a new one.
3. **Nothing in HeroUI can be adapted**: only then build from scratch, and add a one-line comment saying which HeroUI components were considered and why they didn't fit.

HeroUI is the building material, not the design. Every rule in this file still applies to HeroUI components: theme HeroUI's CSS variables to the section 3 tokens, and override its defaults wherever they conflict (shadows, radii on chrome, extra animations, all-caps text, colors outside the token table). Where HeroUI's default and this file disagree, this file wins.

Setup: the global stylesheet imports `@import "tailwindcss";` then `@import "@heroui/styles";`, then `tokens.css`, so our tokens are applied last.

- The app is Next.js 16 (App Router, TypeScript) in `frontend/`. Layout:

```
frontend/
  app/                # layout.tsx (fonts, metadata), page.tsx, not-found.tsx (404), globals.css (imports only)
  styles/
    tokens.css        # every token in section 3, on :root (also maps HeroUI's theme variables)
    base.css          # body, links, focus ring, skip link, reduced motion
  components/
    shell/            # Workspace (current-section state), TitleBar, ActivityBar, Explorer, TabBar
    editor/           # LineGutter, ContributionGrid
    theme.ts          # useTheme / setTheme (client)
    theme-script.ts   # the pre-paint theme script (plain, imported by the server layout)
    HeroName.tsx      # hero name: sr-only text + React Bits TechText canvas (TechText/)
    RepoCard.tsx
    Button.tsx        # ButtonLink: HeroUI Link + buttonVariants
    Terminal.tsx
  sections/
    Readme.tsx        # hero
    Projects.tsx
    About.tsx         # key points
    Education.tsx     # degree, coursework, certifications, languages (two views: EducationViews.tsx)
    Contact.tsx
    NotFound.tsx      # the 404 page's README
  data/
    site.ts           # name, intro, availability, sections, contact rows
    projects.ts       # project cards
    contributions-2026.json  # GitHub contribution snapshot (refresh steps in data/README.md)
  assets/             # project screenshots, one folder per project
```

- Content (project names, descriptions, tech, links, contact handles) lives in `frontend/data/`. Components render data; they don't contain copy that will change.

---

## 3. Design tokens

### 3.1 Color

Put these on `:root` in `tokens.css` exactly as named.

| Token | Hex | Use |
|---|---|---|
| `--bg-chrome` | `#0F1216` | Title bar, activity bar, tab bar, terminal panel |
| `--bg-editor` | `#14171C` | Page background and the editor area |
| `--bg-sidebar` | `#171B21` | Explorer sidebar |
| `--bg-card` | `#161B22` | Repo cards |
| `--bg-raised` | `#21262D` | Secondary buttons |
| `--bg-selected` | `#222833` | Selected file in the explorer |
| `--border` | `#262C35` | Dividers between shell regions |
| `--border-card` | `#30363D` | Card and pill outlines |
| `--border-control` | `#6E7681` | Outlines of inputs and other controls (needs 3:1) |
| `--text-strong` | `#E6EDF3` | Headings, active tab, active file |
| `--text` | `#C9D1D9` | Body text |
| `--text-muted` | `#8B949E` | Secondary text, labels, inactive tabs, meta |
| `--text-faint` | `#484F58` | **Decorative only**: line numbers |
| `--icon-inactive` | `#6E7681` | Inactive activity-bar icons |
| `--accent` | `#6CB6FF` | Links, the `#` in the hero, active tab top border, focus ring |
| `--accent-hover` | `#A5D2FF` | Link hover |
| `--success` | `#238636` | Primary button background |
| `--success-hover` | `#1A7F37` | Primary button hover (white text 5.1:1) |
| `--danger` | `#FF7B72` | Form error text (7.1:1 on `--bg-editor`) |
| `--syntax-green` | `#7EE787` | Prompt paths, availability line |
| `--syntax-purple` | `#D2A8FF` | Keys in the terminal (email, github…) |
| `--lang-react` | `#61DAFB` | Language dot: React |
| `--lang-firebase` | `#FFCA28` | Language dot: Firebase |
| `--lang-nextjs` | `#E6EDF3` | Language dot: Next.js |
| `--lang-laravel` | `#FF2D20` | Language dot: Laravel |
| `--lang-supabase` | `#3ECF8E` | Language dot: Supabase |
| `--lang-mysql` | `#4479A1` | Language dot: MySQL |
| `--lang-csharp` | `#9B4F96` | Language dot: C# |
| `--lang-sqlserver` | `#CC2927` | Language dot: SQL Server |
| `--on-solid` | `#FFFFFF` | Text on `--success` |

Language dots are decorative (the name always sits beside them), so they have no contrast requirement.

Contribution grid scale, empty to busiest: `--contrib-0 #1D2229`, `--contrib-1 #12452F`, `--contrib-2 #1B7344`, `--contrib-3 #2EA35A`, `--contrib-4 #4ADE80`.

Measured contrast ratios (WCAG 2.x):

| Pair | Ratio | Verdict |
|---|---|---|
| `--text-strong` on `--bg-editor` | 15.2 | Pass |
| `--text` on `--bg-editor` | 11.6 | Pass |
| `--text-muted` on `--bg-editor` / `--bg-card` / `--bg-chrome` | 5.8 / 5.6 / 6.1 | Pass (AA body text) |
| `--accent` on any background | 8.0–8.7 | Pass |
| `--syntax-green` / `--syntax-purple` on `--bg-chrome` | 12.2 / 9.6 | Pass |
| White on `--success` | 4.63 | Pass, just barely. Do not lighten it. |
| `--icon-inactive` on `--bg-chrome` | 4.1 | Pass for icons (3:1 needed) |
| `--text-faint` on `--bg-editor` | 2.2 | **Fails**: never use for readable text |
| `--border` / `--border-card` | 1.3 / 1.4 | Decorative only. Never the only cue that something is interactive. |

Color rules:

- Dark is the default theme. The light theme (by request, 3.1a) uses the same token names with its own values; every new color needs a value and a contrast check in both.
- No gradients, glows, glassmorphism or drop shadows. Depth comes from the background steps (`chrome` < `editor` < `sidebar`/`card` < `raised`).
- Green means "go / available / success" (primary action, availability line, contributions). Blue means "link / focus / current". Don't swap them.
- New colors require adding a token here first, with its contrast checked.

### 3.1a Light theme

Set by the theme toggle (4.1) as `html[data-theme="light"]` (the `dark` class comes off so HeroUI's own palette follows), saved in `localStorage` (`theme`) and applied before first paint by the script in `app/layout.tsx` (`themeScript` in `components/theme-script.ts`), so there is no dark flash. The overrides live under `html[data-theme="light"]` in `tokens.css`; tokens not listed keep their dark value (`--on-solid`, the other `--lang-*`). Canvas parts that need real colours (the hero name, the project card light) read `useTheme()` and re-read `--accent` when it changes.

| Token | Light hex |
|---|---|
| `--bg-chrome` | `#EEF1F4` |
| `--bg-editor` | `#FFFFFF` |
| `--bg-sidebar` | `#F6F8FA` |
| `--bg-card` | `#F8FAFC` |
| `--bg-raised` | `#E8ECF0` |
| `--bg-selected` | `#DCE4ED` |
| `--border` / `--border-card` | `#D8DEE4` / `#D0D7DE` |
| `--border-control` / `--icon-inactive` | `#6E7781` |
| `--text-strong` / `--text` / `--text-muted` | `#1F2328` / `#343A42` / `#57606A` |
| `--text-faint` | `#A8B1BB` (decorative only) |
| `--accent` / `--accent-hover` | `#0A5DC2` / `#07448E` (hover darkens in light) |
| `--success` / `--success-hover` | `#1F7A33` / `#19652A` |
| `--danger` | `#B8312B` |
| `--syntax-green` / `--syntax-purple` | `#17702F` / `#7339C9` |
| `--lang-nextjs` | `#1F2328` |
| `--contrib-0` … `--contrib-4` | `#EBEEF1`, `#A6E3B5`, `#5CC46F`, `#2D9A47`, `#1B6E31` |

Measured contrast (WCAG 2.x), lowest background first (`--bg-selected`) then `--bg-editor`:

| Pair | Ratio | Verdict |
|---|---|---|
| `--text-strong` | 12.3 – 15.8 | Pass |
| `--text` | 8.9 – 11.5 | Pass |
| `--text-muted` | 5.0 – 6.4 | Pass (AA body text) |
| `--accent` | 4.9 – 6.3 | Pass |
| `--syntax-green` / `--syntax-purple` on `--bg-chrome` | 5.5 / 5.9 | Pass |
| `--danger` on `--bg-editor` | 6.0 | Pass |
| White on `--success` / `--success-hover` | 5.4 / 7.2 | Pass |
| `--border-control` / `--icon-inactive` | 3.5 – 4.5 | Pass for controls and icons (3:1) |
| `--text-faint` | 1.7 – 2.2 | **Fails**: decorative only |

### 3.2 Typography

Two families, loaded from Google Fonts with `display=swap`:

- **IBM Plex Sans** (400, 500, 600, 700): body copy, card descriptions, buttons, section headings.
- **IBM Plex Mono** (400, 500, 600): the hero heading, file names, tabs, line numbers, terminal, repo names in the explorer.

Rule of thumb: **if it would appear in a real editor's chrome or a file, it's mono; if it's prose for a person to read, it's sans.**

Type scale:

| Token | Size | Line height | Family / weight | Use |
|---|---|---|---|---|
| `--fs-hero` | `clamp(36px, 6vw, 72px)` | 1.05, letter-spacing −0.02em | Mono 600 | The one `h1` |
| `--fs-h2` | 22px | 1.3 | Sans 600 | Section headings ("Pinned projects") |
| `--fs-lead` | 20px | 1.6 | Sans 400 | Hero intro paragraph |
| `--fs-body` | 16px | 1.6 | Sans 400 | Default body |
| `--fs-terminal` | 15px | 1.9 | Mono 400 | Terminal lines, availability line |
| `--fs-button` | 15px | 1 | Sans 600 | Buttons |
| `--fs-card` | 14px | 1.55 | Sans 400 | Card descriptions, line numbers |
| `--fs-ui` | 13px | 1.4 | Mono 400 | Tabs, explorer items, card meta |
| `--fs-micro` | 12px | 1.4 | Sans or Mono 400 | Pills, panel tabs, explorer heading |

Typography rules:

- Never go below 12px. Body copy is never below 16px on phones.
- Measure: prose blocks max 34em (hero) and never more than ~75 characters per line.
- Sentence case everywhere: headings, buttons, tabs, labels. **No all-caps labels and no letter-spaced eyebrow text** above headings.
- Don't emphasize single words with color or italics inside headings. The only colored glyph in a heading is the hero's markdown `#`.
- File and folder names keep their real form: `kanban-board`, `README.md`, `contact.sh` (lowercase, hyphenated, real extensions).

### 3.3 Spacing, size, radius

- Spacing scale (px): `4, 8, 12, 16, 20, 24, 32, 40, 48, 56`. Use the tokens `--space-1` … `--space-10` in that order. Nothing outside the scale.
- Section padding: 40px top, 56px bottom, 56px left (aligned with the end of the line-number gutter), 32px right. On phones: 24px top, 40px bottom, 16px sides.
- Radius: **6px** buttons, **8px** cards and the contribution-grid box, **999px** pills, **2px** contribution cells, **0** for all shell chrome (bars, tabs, sidebar, panel). Radius tells you what's content and what's chrome; don't round the chrome.
- Fixed shell sizes: title bar 36px tall, chat panel 400px wide (`--size-chat`; at most 640px tall when floating at <= 820px, `--size-chat-height`), activity bar 52px wide, explorer 232px wide, line-number gutter 56px wide. About portrait: 320px tall (`--size-portrait`). Contact popup: bubble 56px (`--size-bubble`), panel 400px (`--size-panel`), pop 260ms (`--duration-pop`). Theme-toggle spin: 500ms (`--duration-spin`, `--ease-spin`).
- Touch targets: every clickable thing is at least 44×44px (activity-bar icons are 44×44; buttons have min-height 44px). Explorer rows are 13px text with 5px vertical padding in the sidebar; in the phone drawer (section 5) they are 44px tall.

---

## 4. Layout: the shell

```
┌──────────────────────────── title bar (36) ─────────────────────────────┐
├────┬──────────────┬─────────────────────────────────────────────────────┤
│ A  │  EXPLORER    │  tab bar: README.md | projects.json | contact.sh     │
│ c  │  (232)       ├─────────────────────────────────────────────────────┤
│ t  │  portfolio   │  #readme      hero (gutter + content)                │
│ i  │   README.md  │  #repos       pinned projects                        │
│ v  │   projects/  │  #terminal    terminal panel (contact)               │
│ (52│   contact.sh │                                                     │
└────┴──────────────┴─────────────────────────────────────────────────────┘
```

- Root: `min-height: 100vh`, column flex: title bar, then a wrapping row (`activity bar | explorer | main`). No status bar.
- `main` is `flex: 999 1 560px; min-width: 0` so it takes all remaining width and never overflows.
- **Alignment:** each section's content sits in one centered column (`--max-column`: 980px content plus the 56px gutter, `margin-inline: auto`), so all sections share the same left edge. Text inside the column stays left-aligned; only the title-bar text is centered. Prose keeps its own measure (hero intro 34em).
- The page scrolls as one document. The title bar, tab bar, activity bar and explorer are `position: sticky` so navigation stays in view (`html` has `scroll-padding-top` so anchored sections land below the sticky bars). Don't use `position: fixed` panels or a separately scrolling `main`; that breaks mobile and in-page links.

### 4.1 Shell parts

**Title bar**: `--bg-chrome`, bottom `--border`, centered mono 13px `--text-muted` text: the project folder name (`mark-arone-portfolio`), `aria-hidden`. No fake traffic-light buttons, no fake window controls.

**Chatbot button and chat panel** (by request; `TabBar.tsx`, `ChatPanel.tsx`, copy in `chatbot` in `site.ts`): a HeroUI `Button` at the right end of the tab row, in line with the tabs (the tabs scroll in their own `nav` beside it, so it stays in view): chat icon plus "Talk to chatbot" in mono 13px `--text-muted`, 1px `--border` on its left, square corners, full row height; hover `--bg-raised`; while open `--bg-selected` + `--text-strong`, with `aria-expanded`/`aria-controls`. Hidden at <= 820px, where a floating bubble replaces it (below). It toggles an `<aside>` in the shell row after `main`: its width grows from 0 to `--size-chat` (260ms), so `main` shrinks beside it instead of being covered (the row stops wrapping while it's open), and the inner column is pinned right so the panel slides in from the right. Panel: `--bg-sidebar`, 1px `--border` left, sticky below the title bar. Header "Ask about Arone" (the chatbot calls him Arone) (sans 600 16px) with a 44px close button; one assistant message (32px `--bg-raised` circle with a `--accent` code icon, sans 16px `--text`) with a link to the contact section; a composer at the bottom: React Bits `PromptBar` (`components/PromptBar/`, by request, exception to 2.1), with sources, commands, models, effort (and so its sparks and gradient glow) and dictation all off, and the + button hidden ("Portfolio edit" lines). Themed from `ChatPanel.module.css`: `--bg-editor` box, 1px `--border-control` (`--accent` while focused), radius 8px, sans 16px, placeholder `--text-muted`, a 44px send button that is `--bg-raised` when empty and `--success` with white when there's text (its arrow squash and press scale are the vendor's click feedback), focus ring restored. Typing is disabled for now (the composer sits in a `<fieldset disabled>`, placeholder "Pick a topic above for now"); only the topic chips post messages. No chatbot is connected yet: if typing is turned back on, a sent message shows on the right in a `--bg-raised` bubble and the assistant replies with `chatbot.reply` and the contact link. The message list is `role="log"`. Above the composer, a row of topic chips (`chatTopics` in `data/chat-topics.ts`: Projects, Skills, Education, Availability, Services, Internship, Contact) as HeroUI `Button`s: pills (999px), 44px tall, 1px `--border-control`, sans 14px `--text`, hover `--bg-raised`; one row that scrolls sideways (`overflow-x: auto`, an exception to the section 5 list of sideways scrollers), under a 1px `--border` line. Scrollbars in the panel (chips row, message list) are thin `--border-card` pills on a clear track, `--text-muted` on hover. A chip posts its label as the visitor's message; after 900ms of three pulsing `--text-muted` typing dots (an ambient-while-waiting animation, by request; static with reduced motion) the assistant's answer rises 4px and fades in (`--duration-pop`; the visitor's bubble does the same, and the list glides to the newest message) from the site's data (projects link to their cards, contact rows to their real links), so they work with no chatbot connected. While a reply is typing, every chip is `isPending` (presses ignored, focus kept; `--text-muted` text, `--border-card` outline) so visitors can't stack questions. On phones, following an in-page link from the chat closes the panel. Focus moves to the close button on open and back to the toggle that is on screen on close; Escape closes; `inert` while closed. At <= 820px (by request) the toggle is a 56px (`--size-bubble`) `--success` circle with a white 24px chat icon, fixed 24px from the bottom-right corner (`Workspace.tsx`), hover `--success-hover`; the panel floats over the page (`position: fixed`, an exception to section 4) in the same corner, `min(--size-chat, viewport)` wide and up to `--size-chat-height` tall, framed like the contact popup (1px `--border-control`, 2px `--accent` top edge, radius 8px), and pops out of the bubble like the contact panel (scale 0.1 + opacity from the bottom-right, `--duration-pop`, same easings; closing shrinks it back) while the bubble shrinks away. While it's open the page can't scroll, and a clear backdrop over the page closes it on any tap outside the panel (the tap does nothing else). Phones keep the same corner panel (no full-width sheet), so the page stays visible around it. Don't use Claude's or any other assistant's name, logo or colors in it.

**Theme toggle** (by request; `TabBar.tsx`, label in `themeToggle` in `site.ts`): a HeroUI `ToggleButton` just before the chatbot button, sharing its chrome (1px `--border` left, square, full row height, `--text-muted`, hover `--bg-raised` + `--text-strong`), 44px wide, icon only: a 16px moon (dark, default) that cross-fades to a sun when pressed (`aria-pressed`, `aria-label` "Light mode"). Pressing switches the whole site to the light theme (3.1a): the new theme grows out of the button's centre as a circle over a snapshot of the old one (View Transitions API, `switchTheme` in `components/theme.ts`; same 800ms and easing as the page-load reveal; instant with reduced motion or without browser support). It also spins the icon a full turn (`--duration-spin` with a slight overshoot); hover tilts it 30deg.

**Activity bar** (decorative `<div aria-hidden="true">`, by request): one 44×44 icon per section (README, about, education, skills, projects, contact), plain `<span>`s, not links: no pointer, no hover, not focusable. It only shows where the visitor is; the explorer and tabs navigate. Icons are 22px inline SVG, stroke 1.6, `currentColor`. The current section's icon is `--text-strong` with a 2px `--accent` left border; others are `--icon-inactive`.

**Explorer** (`<aside>`): heading "Explorer" (12px, sentence case, `--text-muted`), then the root folder name in sans 600 `--text-strong`, then a tree in mono 13px. Indent 30px for root files, 46px for children (16px per level). Plain folders end with `/` and are `--text-muted`, not links. Two collapsible folders (`explorerFolders` in `site.ts`): `readme` (README.md, resume.pdf, about.md, education.md, skills.ts) and `projects` (one file per project from `projects.ts` `file`, no `projects.json`: kebab-case name plus the main stack's extension, e.g. `e-chatco.tsx`, `batoda.cs`). Each is built on HeroUI `Disclosure`: the row is a `<button>` with an 18px folder icon (closed / open variants, stroke 1.8) and the name in `--text-muted`, then a 14px chevron pushed to the right edge (points right when closed, rotates down when open, 150ms), open by default, its name aligned with root files (30px) and its files at 46px. Opening and closing uses HeroUI's panel animation (height + opacity, 200ms). Project files are links to their card (`#project-<name>`, `projectId` in `projects.ts`); clicking one also fires `project:highlight`, which sends one light lap around that card (7.2). A clicked project file keeps the current highlight (`--bg-selected` + `aria-current`) until the visitor scrolls out of the projects section; while the projects section is current and no project is selected, the `projects` folder row takes the highlight instead (it has no section file of its own). When a folder is collapsed and the current section is inside, the folder row takes the `--bg-selected` highlight so the explorer still agrees with the tabs. Every file row starts with a 16px `--text-muted` icon by extension in an 18px box (`.md` page with lines, `.ts`/`.tsx`/`.cs` `</>`, `.json` braces, `.sh` terminal) and a 4px gap, so names still sit at 30px / 46px. Files that map to a section are `<a href="#section">`. The current file has `--bg-selected` and `--text-strong`. Files that link nowhere (e.g. `resume.pdf` when no PDF is uploaded) are plain `--text-muted` text, never dead links.

**Tab bar**: `--bg-chrome`, mono 13px, horizontally scrollable on overflow. Active tab: `--bg-editor` background, `--text-strong`, 2px `--accent` top border. Inactive: `--text-muted`, transparent 2px top border so heights match. Tabs are clickable links to their section; the active tab updates as the visitor scrolls (IntersectionObserver), and so do the activity bar and explorer highlights. **All three always agree on the current section.**

**`resume.pdf`** (by request): in the explorer inside the `readme` folder right under `README.md` (a child file row with the `.md`-style page icon), and in the tab bar right after `README.md`. It opens the resume preview (`ResumePreview.tsx`, 6.1) instead of scrolling, so it is a HeroUI `Button` styled as a file row / inactive tab and is never current. Shown only when `site.resume` is set; its name is `site.resumeFile`.


---

## 5. Responsive behavior

| Width | Behavior |
|---|---|
| ≥ 1024px | Full shell as drawn. |
| 821–1023px | Full shell; project grid drops to one column when cards can't reach 340px. |
| ≤ 820px | Hide activity bar, explorer, tabs and the chatbot button (`display: none`). By request, the tab row becomes: a 44px burger (`MobileNav.tsx`, menu icon, 1px `--border` right) on the left, then the current file's name drawn like the active tab (plain text), then the theme toggle on the right. The burger opens the explorer tree (`ExplorerTree`, shared with the sidebar) in a HeroUI `Drawer` from the left: `--size-explorer` wide, `--bg-sidebar`, 1px `--border` right, square, no shadow, transparent backdrop, header "Explorer" (sans 600 16px) with a 44px close button, rows 44px tall; HeroUI's slide, Escape, outside tap and swipe-left close it, and following a link closes it. The chatbot becomes a floating bubble (4.1). Projects become one swipeable row (6.2). Gutter shrinks to 40px. |
| ≤ 480px | Hide the line-number gutter entirely. Hero heading falls to its 36px floor. The contribution grid sits in an `overflow-x: auto` box, never squashed. |

- Test at 375, 768, 1024 and 1440px. No horizontal page scroll at any width: only the tab bar, contribution grid, terminal and (at <= 820px) the project row may scroll sideways, each inside its own box.
- Project grid: `grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr)); gap: 16px`. At <= 820px (by request) it is one row instead: flex, `overflow-x: auto`, `scroll-snap-type: x mandatory`, each card `min(340px, 85%)` wide so the next one peeks in as the swipe cue, thin `--border-card` scrollbar.

---

## 6. Sections

### 6.1 Hero: `README.md` (`<section id="readme">`)

Structure, top to bottom, beside a line-number gutter:

1. `h1` in mono: `# Mark Arone Dela Cruz`. The `#` is `--accent` and is a separate `<span>` with `aria-hidden="true"`; the name is `--text-strong`. The name is drawn by React Bits `TechText` (`HeroName.tsx`, by request instead of HeroUI, exception to 2.1) at the hero's own size, font and letter-spacing: the letter under the pointer (or the idle sweep) turns into a dashed outline inside an `--accent` selection frame with specks, and letters can be dragged and spring back. The real name stays in the `h1` as `sr-only` text; the canvas is `aria-hidden`. The canvas can't wrap, so on narrow screens the name shrinks to fit one line instead of wrapping. Its 10px frame labels are decorative canvas drawing, exempt from the 12px floor.
2. Intro paragraph, `--fs-lead`, max 34em: who you are and what you build, in one or two plain sentences.
3. Availability line in mono 15px `--syntax-green`, written like a markdown list item: `- Open to Software Development Internship Opportunities starting January 2027 (Frontend, Backend, or Full-Stack Development).`. Remove it when it stops being true; never leave stale availability.
4. Buttons: primary "See my projects" (scrolls to `#repos`), secondary "Preview resume" (by request, `ResumePreview.tsx`): opens `public/resume.pdf` in a HeroUI `Modal` (message-popup panel look, `--size-preview` wide, full height, an iframe of the PDF) with a primary "Download resume" link in its footer. Hide it if no PDF exists. The public PDF leaves out the phone number and placeholder links from `docs/`.
5. Contribution grid (see 7.5) captioned "Contributions in 2026".

Line-number gutter: mono 14px, line-height 28px, `--text-faint`, right-aligned, 16px right padding, `aria-hidden="true"`, `user-select: none`. Numbers count real visual rows loosely; don't try to sync them with text wrapping.

### 6.2 Projects: pinned repositories (`<section id="repos">`)

- Top border `--border`. Heading "Pinned projects" (`h2`).
- One `RepoCard` per project from `frontend/data/projects.ts`, in priority order (best project first). Show 4–6; more than 6 means it's time for a separate projects page.
- **Don't invent metrics.** No fake stars, forks or view counts. Show a star count only if it comes from the real GitHub API.

### 6.3 About: `about.md` (`<section id="about">`)

- Same section padding and top border as projects. Heading "About me" (`h2`). Content comes from `frontend/data/about.ts` (source: `docs/UPDATED PORTFOLIO.docx`).
- One paragraph (`about.body`, Mark's key points written as prose) at `--fs-lead` (sans 20px / 1.6 `--text`, 16px on phones), max 34em. The section's one memorable thing is that it reads like a short personal note.
- Portrait (by request): a background-free cutout (`assets/about/portrait.png`, cropped from `assets/clearbg.png`) on the right, `--size-portrait` (320px) tall, no frame, radius or shadow. It is pulled through the section's bottom padding so its cropped edge stands on the next section's top border. It wraps under the paragraph when the copy can't keep 340px; at <= 820px (by request) it always sits under the paragraph, centered. Alt text lives in `about.portraitAlt`.
- Portrait greeting (by request, `PortraitGreeting.tsx`): the photo is a HeroUI `Button` (sr-only label "Say hello"). Each click pops a speech bubble just right of the face (left edge at 62% of the photo, 12px from its top; the section has `overflow-x: clip` as a safety net) (`--bg-raised`, 1px `--border-card`, radius 8px, sans 600 16px `--text-strong`, a small tail pointing left at the face; scale + opacity, `--duration-pop`). Clicks less than 1.8s apart are one streak: clicks 1–3 show `about.greetings` in order, the 4th on shows `about.greetingTooMany` ("bruh.."), and the bubble hides 1.8s after the last click. The bubble sits in a `role="status"` region so screen readers hear it. Its exclamation marks break section 10, by request.

### 6.3a Education: `education.md` (`<section id="education">`)

- Right after About, same padding and top border. Heading "Education" (`h2`). Content in `frontend/data/education.ts` (source: `docs/UPDATED PORTFOLIO.docx`).
- Two columns (`repeat(auto-fit, minmax(min(100%, 340px), 1fr))`, 40px gap), stacking on narrow screens. Left: degree (sans 600 20px `--text-strong`), then school and years on one `--text-muted` line, then "Coursework" (`h3`) as a plain ledger: one course per row in sans `--text`, rows as tall as the certification rows and split by the same `--border` lines, no hover. Right: "Certifications" (`h3`) as a ledger, then "Languages" (`h3`) as one `--text-muted` line.
- The section's one memorable thing is the certification ledger: one row per certificate, issuer in a 110px mono 13px `--text-muted` column, the title in sans `--text`, rows split by 1px `--border` lines. A row with an `href` in `education.ts` is a HeroUI `Link` to the public badge or certificate (new tab); the rest are HeroUI `Button`s (by request, not wired up yet: they break "no dead links" until the certificate files exist). Both look the same, with a 16px up-right arrow on the right in `--text-muted`. Hover: row `--bg-raised`, title `--text-strong`, arrow `--accent` nudged 2px up-right. Press: row `--bg-selected`, arrow `--accent-hover` 4px up-right. All 150ms, no scale. The ledger shows only `certifications` (by request, six). A "View all" text button sits at the right end of the "Certifications" heading row (HeroUI `Button` with no outline or background: sans 14px italic `--text-muted`, underlined, `--text-strong` on hover, 44px tall, baseline-aligned with the heading). It swaps the section body in place (`EducationViews.tsx`, by request): the "Education" `h2` and the two-column view slide out to the left together (`translateX(-30%)` + fade) while the "all" view slides in from the right, holding a "Go back" text button (16px left arrow + sans 14px `--text-muted`, no background, `--text-strong` on hover with the arrow leaning 2px left), an "All certifications" heading (an `h2`, styled like the `h3`s, since the section's own heading is gone), and every certificate (`certifications` then `moreCertifications`) as two ledgers in the same two-column grid, whose rows rise 4px and fade in one after another (`--stagger`). "Go back" reverses it. The slide uses `--duration-slide` (600ms) and `--ease-slide`; the box's height glides between the two views (a `height` transition, an exception to the opacity/transform/colors rule) so the page below moves smoothly. The hidden view is `inert`; focus moves to "Go back" on open and back to "View all" on return. Instant with reduced motion. "View all" is hidden when `moreCertifications` is empty.
- Every `h3` is sans 600 16px `--text-strong`; later `h3`s in a column get 32px above.
- Don't publish the phone number or street address from the resume.

### 6.3b Skills: `skills.ts` (`<section id="skills">`)

- Right after About. Heading "Skills" (`h2`). Content in `frontend/data/skills.ts` (groups from the resume).
- The section's one memorable thing: the skills shown as a code file, one `import { …skills } from "group";` line per group, in mono 15px / 1.9 inside a card box (`--bg-card`, 1px `--border-card`, radius 8px). Syntax colours: `import`/`from` `--syntax-purple`, skill names `--text-strong`, group strings `--syntax-green`, braces/commas `--text-muted`. Line numbers come from a CSS counter in the 56px gutter (`--text-faint`, decorative); wrapped lines indent under the first skill; skill names never break mid-name.
- Screen readers hear "Group: skill, skill, …": the code punctuation is `aria-hidden`, the group label is `sr-only`.
- On phones (≤ 480px): 13px, no line numbers.
- Hover (by request; breaks "`cursor: pointer` only on clickable things"): each line, its number included, has a pointer cursor. On hover the whole line goes to weight 500 (Plex Mono keeps its widths, so nothing reflows), its number turns `--text-strong`, and a logo marquee appears just above the line: `--size-marquee` (320px) wide, `--bg-chrome`, 1px `--border-control` with a 2px `--accent` top edge, radius 8px. Inside, the group's tools (`logos` in `skills.ts`) scroll left in a loop, each a 22px Simple Icons mark in `--text-strong` plus its name in mono 12px `--text-muted`. Tools without a Simple Icons mark show their name only. CSS-only and `aria-hidden` (the names are already in the line), so it adds no tab stops. With reduced motion the logos sit still and wrap instead of scrolling.
- No skill bars, percentages or star ratings.

### 6.4 Contact me: the message popup (inside the terminal, 6.5)

- No section of its own: the primary button "Send me a message" sits inside the terminal body, beside the contact rows (passed to `Terminal` as `children`). The terminal section's `h2` is "Contact me" (`sr-only`). Copy lives in `messageForm` in `frontend/data/site.ts`.
- The button opens the form in a HeroUI `Modal` (`ContactPopup.tsx`): a green 56px bubble with a mail icon flies from the button to the bottom-right corner (X and Y on different easings so it arcs, ~560ms), then the panel pops open from that corner (scale + opacity, 260ms). Closing reverses it: the panel shrinks back into the corner (260ms). The backdrop holds through the close (the modal unmounts when the backdrop's exit animation ends), which applies to every HeroUI modal here; the resume preview opens and closes with a 0.96 scale + fade (260ms). On phones (≤ 480px) the panel is a full-width bottom sheet.
- Panel: 460px wide, `--bg-card`, 1px `--border-control` with a 2px `--accent` top edge (like the active tab), radius 8px, no shadow, transparent backdrop. Top to bottom:
  - Header bar (`--bg-chrome`): 32px green (`--success`) circle with the mail icon, heading (sans 600 16px), 44×44 close button.
  - Mono 13px email lines: `To:` in `--syntax-purple` + the address in `--text-strong`, then `- I usually reply within a day.` in `--syntax-green`.
  - Fields: name and email side by side (stacked when narrow), then an optional full-width "Company or organization" field (by request; the label ends in a `--text-muted` "(optional)"; sent as `company`), message below. Focused inputs get an `--accent` border. Placeholders (by request): "Your name" and "example@gmail.com". After the Email label sits a 16px `--text-muted` (?) icon (HeroUI `Button` in a HeroUI `Tooltip`, 44px target pulled in with negative margins, `--text-strong` on hover) whose tooltip says `fields.email.hint`; it opens on hover, focus or press (touch has no hover). Tooltip: `--bg-raised`, 1px `--border-card`, radius 6px, sans 14px `--text-strong`, no shadow.
  - Footer bar (`--bg-chrome`): status text on the left, "Send message" on the right. Escape, the close button or clicking outside closes it; focus moves into the panel on open and returns to the button on close.
- With reduced motion, there is no bubble: the panel just appears.
- The form inside is built from HeroUI `Form`, `TextField`, `Label`, `Input`, `TextArea`, `FieldError` and `Button`, styled per 7.7. Fields: name, email and message are required, with plain-sentence errors under each field; company is optional. One primary button: "Send message".
- Sends through Web3Forms using `NEXT_PUBLIC_WEB3FORMS_KEY` (setup in `frontend/data/README.md`). Without the key, Send never pretends to work: the status line says the form isn't connected and links the email address.
- The status line under the button is `role="status"`: `--text-muted` with a mailto link on failure or when the key is missing.
- On success (by request) the form fades out (kept in the layout, so the panel keeps its size) and a centered success view takes its place: a 64px (`--size-sent-mark`) `--syntax-green` circle draws itself from the top (`--duration-draw`), then a check draws inside it (`--duration-pop`), then `messageForm.sentTitle` (sans 600 20px `--text-strong`, focused so screen readers read it) and `sentText` (16px `--text-muted`) rise 4px and fade in. The popup closes itself 3s after sending; the next open starts with a fresh form. With reduced motion the view appears finished. Centered text is an exception to section 11, by request.

### 6.5 Contact: terminal (`<section id="terminal">`)

- `--bg-chrome` background, top `--border`, pushed to the bottom of `main` (`margin-top: auto`).
- Panel tabs row: "Terminal" (active: `--text-strong` with 1px underline), "Problems", "Output" (`--text-muted`, decorative spans, not links).
- Body, mono 15px, line-height 1.9:
  1. Prompt line: `~/portfolio` in `--syntax-green`, `$` in `--text-muted`, then the command `npm run contact`.
  2. One output line in `--text-muted`: a plain sentence such as "Say hello. I reply within a day."
  3. A 2-column grid (110px key column, 12px gap): keys in `--syntax-purple` (`email`, `github`, `facebook`, `linkedin`), values as real `<a>` links in `--accent` (`mailto:` for email). A handle that doesn't exist yet shows a plain `--text-muted` value (e.g. `coming soon`), never a sample or dead link.
     Beside the grid (two equal columns, `minmax(min(100%, 340px), 1fr)`, vertically centered, 40px gap; stacked when narrow): a `--text-muted` question (`messageForm.prompt`) and under it the "Send me a message" button (6.4), with the secondary "Preview resume" button (6.1) beside it (by request). Every grid row is at least 44px tall so text-only rows space like link rows.
  4. Final prompt line ending in the blinking caret (9×18px block, `--text`).
- The terminal is not a real shell. No typing input, no fake commands. The contact form opens from the button in the terminal (6.4) with real labels and inputs, never a pretend command line.

---

### 6.6 404 page (`app/not-found.tsx`, `sections/NotFound.tsx`)

- Any unmatched URL keeps the whole shell (title bar, activity bar, explorer, tab bar, chat) and swaps only the editor content for a README-style page: same gutter and column as the hero, `h1` `# Page not found` (blue `#`, hero size), a lead paragraph saying what happened and where to go, a mono `--text-muted` line `- Error 404: nothing at <path>` (the path is read in the browser, so it only shows after hydration), then primary "Go to the README" (`/`) and secondary "See my projects" (`/#repos`). Copy in `notFound` in `site.ts`; the tab title is `notFound.title`.
- The 404 content has no section id, so no tab, file or activity icon is current. Because of this page, shell links are `/#section` (not `#section`), which is still a plain in-page jump on the home page.

## 7. Components

### 7.1 Button

| Variant | Background | Text | Border | Use |
|---|---|---|---|---|
| Primary | `--success` | `#FFFFFF` | none | The one main action per view |
| Secondary | `--bg-raised` | `--text-strong` | 1px `--border-card` | Everything else |

Shared: min-height 44px, padding 0 20px, radius 6px, Sans 600 15px, `display: inline-flex; align-items: center`, `cursor: pointer`. Hover: primary darkens to `--success-hover`, secondary to `#30363D` (`--border-card`), `transition: background-color 150ms`. No scale or translate on hover (no layout shift). Use `<a>` when it navigates and `<button>` when it acts. **At most one primary button per section.**

Labels say exactly what happens: "See my projects", "Download resume", "Send message". Never "Submit", "Click here" or "Learn more". No arrows (→) appended to labels.

### 7.2 RepoCard (`<article>`)

```
[repo icon] kanban-board ................................ (Public)
Role: Full-stack developer
Drag-and-drop task board. Columns and cards save to
localStorage, so nothing is lost on refresh.
(●) React   Updated Nov 2026
```

- Built on HeroUI `Card` (rendered as `<article>`) with `Chip` for the pill and `Link` for links.
- `--bg-card`, 1px `--border-card`, radius 8px, `overflow: hidden`. A project screenshot sits flush at the top (16:9, `object-fit: cover`, anchored top-left, 1px `--border-card` below it), then the body: padding 18px 20px, column flex with 10px gap; the meta row has `margin-top: auto` and `min-height: 44px` so rows of cards align. Use the landing or public screen, not admin screens with real people's names.
- Name: the repo's real kebab-case name, sans 600 16px, an `<a>` in `--accent` pointing to the live demo. Repos are never linked (by request: visitors don't need the code); with no demo (e.g. a desktop app) the name is plain `--text-strong` text. Card hover changes only the border to `--text-muted` (150ms); the card itself is not one giant link.
- Pill: the project type, as on the resume: "Capstone", "Client project" or "Class project", 12px, `--text-muted`, 1px `--border-card`, radius 999px, padding 1px 8px, pushed right with `margin-left: auto`.
- Role (by request): right under the name, one line "Role: Full-stack developer" in 14px sans, "Role:" `--text-muted` and the role in 600 `--text`. It comes from `role` in `projects.ts`; say what you actually did on that project.
- Description: 14px `--text-muted`, 1–2 sentences, max ~140 characters. Say what it does for the user, not how it's built.
- Meta row, 13px `--text-muted`: one 10px colored dot + name per main technology (max 3), then "Updated Mon YYYY". Language dots use `--lang-*` tokens; add a token before adding a language.
- Highlight (by request; React Bits `StarBorder` in `ProjectHighlight.tsx`, exception to 2.1 and to "no glows"): clicking a project file in the explorer scrolls to its card and sends one `--accent` light with a fading trail and a soft glow once around the card border (about 0.9s), then it fades out. Hidden at rest, no endless cruise, no hover or click effects on the card itself. With reduced motion the border flashes once instead. The `#repos` section clips sideways overflow (`overflow-x: clip`) because the light's canvas reaches 48px past each card.

### 7.3 File tree item

Mono 13px, padding 5px 16px plus indent, full-row link. States: default `--text`; hover background `--bg-raised`; current `--bg-selected` + `--text-strong`; folder `--text-muted`, non-interactive.

### 7.4 Tab

Mono 13px, padding 10px 18px, 2px top border. States in section 4.1. File names only; no close "×" icons (they'd suggest an action that doesn't exist).

### 7.5 ContributionGrid

- 52 columns × 7 rows of 11px cells, 3px gap, 2px radius, `grid-auto-flow: column`.
- Colors from `--contrib-0` to `--contrib-4`.
- Real data from the GitHub contributions API is preferred. Until then, a deterministic sample pattern is allowed, but the grid must be `aria-hidden="true"` and must not show a total ("312 contributions") that isn't real.
- Wrapped in a box: 1px `--border`, radius 8px, padding 20px, `overflow-x: auto`.

### 7.6 Icons

- Inline SVG only, 24×24 viewBox, `fill="none"`, `stroke="currentColor"`, stroke-width 1.6 (activity bar) or 1.8 (small 16px icons). Rounded joins aren't required; keep them consistent per icon.
- Decorative icons get `aria-hidden="true"`. Icon-only links/buttons get `aria-label`.
- No emoji anywhere in the UI. No icon fonts. No third-party brand marks except official GitHub/LinkedIn marks in contact links, if used, taken from their official press kits or Simple Icons, and (by request) the monochrome Simple Icons marks in the skills hover marquee (6.3b).

### 7.7 Form fields (when needed)

Background `--bg-editor`, 1px `--border-control`, radius 6px, min-height 44px, padding 0 12px, Sans 16px `--text-strong`, placeholder `--text-muted`. Every field has a visible `<label>` above it (Sans 14px `--text`). Errors appear directly under the field in `--danger` with a plain sentence saying what to fix ("Enter an email address like name@example.com"), and the field gets `aria-invalid="true"` + `aria-describedby`.

---

## 8. Motion

- Ambient animations: the terminal caret blink (`steps(1)`, 1.1s, infinite) and, by request, the hero name's `TechText` idle sweep (speed 0.5; it pauses while the pointer is on the name and when the hero is off screen). Don't add a third.
- Interaction feedback only otherwise: color/background/border transitions of 150ms on hover and focus. Animate only `opacity`, `transform`, colors.
- Click-started exceptions: the contact bubble flight and panel pop (6.4), the explorer folder opening/closing (HeroUI `Disclosure` height + opacity, 200ms, 4.1), the project card light lap (7.2), the certification row press and the education "View all" slide (6.3a), the portrait greeting bubble (6.3), the theme-toggle icon spin, its hover tilt and the theme reveal circle (4.1), the message-sent check (6.4), and the chat panel opening (4.1; it animates `width` so the page can reflow beside it, an exception to the opacity/transform/colors rule; at <= 820px it pops out of the chat bubble instead, and the bubble shrinks away), and the explorer drawer slide (HeroUI `Drawer`, section 5). Hover-started exception: the skills logo marquee (6.3b), which only runs while its line is hovered. Don't add more click animations without updating this file.
- Page load (`components/PageLoader.tsx`): an inline script in `app/layout.tsx` sets `html[data-loading]` before first paint, which clips the shell away and shows the React Bits `LatticeLoader` (orbit, 3×3, `--accent`, mono label "Opening workspace") centered on `--bg-editor`. After the window load event, fonts and at least 1800ms (about two orbits), it switches to the green check ("Ready"), with the dots-to-check and label change slowed from 200ms to 500ms (`--duration-loader-swap`), holds 1000ms in total, then the shell is revealed as a circle growing from the viewport center (`clip-path`, 800ms). The page stays in the HTML the whole time; without JS an 8s fallback removes `data-loading`. Reduced motion skips the reveal. `LatticeLoader` is used instead of HeroUI's Spinner by request (exception to 2.1).
- Guide cursor (by request, `components/GuideCursor.tsx`): once per page load, 700ms after the loader is gone, a second pointer (22px arrow in `--accent` outlined in `--bg-chrome`) fades in at the viewport center, then glides (1100ms, X and Y on different easings so it arcs) to each explorer row in `guideTour` (`site.ts`; rows carry `data-guide`): the `readme` folder, the `projects` folder, `contact.sh`, then the "Talk to chatbot" button (`data-guide="chatbot"`; its label sits on the pointer's left so it stays on screen). At each it shows a name-tag label (`--accent` background, `--bg-chrome` sans 600 14px, radius 6px, pops in over `--duration-pop`) for 2600ms. After the last one it fades out (400ms) and unmounts. It is `aria-hidden` with no pointer events, and it's skipped at <= 820px (no explorer) and with reduced motion. The contact label's exclamation mark breaks section 10, by request.
- No scroll-triggered reveals, fade-up sections, parallax, typing effects in the hero, or page transitions (the one-time load reveal and the guide cursor above are the only exceptions).
- `@media (prefers-reduced-motion: reduce)`: the caret stops blinking (stays solid), the hero name's sweep and click effects are off (TechText checks this itself), all transitions drop to 0ms, smooth scrolling is turned off, and the contact bubble is skipped (the panel opens directly).

---

## 9. Accessibility (non-negotiable)

- Landmarks: `<aside>` (explorer), `<nav aria-label="Files">` (tab bar), `<main>`, one `<h1>`, `<h2>` per section. Add a "Skip to content" link as the first focusable element, visible on focus.
- Focus ring on every interactive element: `outline: 2px solid var(--accent); outline-offset: 2px` via `:focus-visible`. Never `outline: none` without this replacement.
- Tab order follows visual order: explorer → tabs → main content (the activity bar is decorative and not focusable).
- All decorative editor chrome (line numbers, contribution grid, panel tabs "Problems/Output", caret) is `aria-hidden="true"` or plain non-focusable text.
- Color is never the only signal: the active tab has both color and the top border; language dots always have the language name next to them.
- `cursor: pointer` on everything clickable, and only on things that are clickable.
- Images (project screenshots, if added) have alt text that describes what the screenshot shows.
- `<html lang="en">` and a viewport meta tag `width=device-width, initial-scale=1`.

---

## 10. Copy and voice

- Plain, first person, short. Write for a recruiter or classmate skimming in 20 seconds.
- Describe projects by what they do for someone ("Search any city and get the 5-day forecast"), then the tech in the meta row.
- Editor flavor stays in the chrome (file names, `npm run contact`). Prose stays human. Don't write paragraphs as code comments or JSON.
- Sentence case. No exclamation marks in UI. No "Hi there 👋", no "passionate developer", no buzzwords.
- Never ship placeholder text. Before publishing, search the codebase for `[your`, `[username]`, `example.com` and `lorem` and replace every hit.

---

## 11. Don'ts (quick list)

- No gradients, shadows, glows or glass. Both themes (3.1, 3.1a) follow every rule here.
- No all-caps labels, eyebrow text, or `A · B · C` meta strings in content.
- No fake numbers (stars, contributions totals, visitor counts).
- No dead links; non-functional chrome is plain text.
- No emoji, icon fonts or copied product logos.
- No center-aligned text in `main` (the content column is centered; the text in it is left-aligned).
- No scroll animations, and no ambient animation beyond the caret and the hero name sweep (section 8).
- No hard-coded colors, fonts or spacing outside `tokens.css`.
- No new color, font size or radius without adding it to this file first.

---

## 12. Before you call a UI change done

- [ ] Uses a HeroUI component (or an adapted one) wherever one exists; anything built from scratch says why (section 2.1).
- [ ] Uses only tokens from section 3; nothing hard-coded.
- [ ] Mono vs sans follows the rule in 3.2.
- [ ] Works at 375 / 768 / 1024 / 1440px with no page-level horizontal scroll.
- [ ] Tab bar, activity bar and explorer agree on the current section.
- [ ] Every interactive element: real `<a>`/`<button>`, ≥ 44px target, visible focus ring, `cursor: pointer`.
- [ ] Decorative chrome is `aria-hidden` and not focusable.
- [ ] Text contrast ≥ 4.5:1 (check against the table in 3.1 for any new pair).
- [ ] Reduced motion respected.
- [ ] No placeholder text, fake metrics or dead links left.
- [ ] If the change adds a pattern not covered here, this file is updated in the same change.
