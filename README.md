# Bento.folio

A playful, free, open-source portfolio generator. No account, no build step, no boring templates.

 Highlights

5 Bold Themes: Neo-Brutal Pop, Acid Y2K Sticker, Matcha Risograph, Bauhaus Toybox, and Pixel Arcade OS.

4 Layouts & 4 Font Pairings: Bento Grid, Split Studio, Poster Gallery, and Zine Resume with a 1-click Shuffle dice.

Playable Modes: Switch between Web, Interactive Terminal, Fake OS (draggable windows), and a 2D Mini-Map (WASD/Arrows).

Viral & Career Tools: Roast My Portfolio, 7-Second Recruiter View (estimated), Portfolio Wrapped, Job Post Tailor, GitHub Time Machine, and Ask My Portfolio chat.

Zero Lock-In: Instant GitHub import, localStorage auto-save, portfolio.json import/export, Print PDF Resume, and 1-click standalone index.html export.

 Quick Start

Open index.html directly in any browser.

Customize your profile, projects, and theme.

Click Export HTML and host for free on GitHub Pages, Netlify Drop, or Vercel.

## Choose your editor

| Editor | Path | Best for |
| --- | --- | --- |
| Classic V1 | `/` | Bold themes, interactive modes, GitHub import and resume tools |
| Studio V2 | `/v2/` | Drag-and-drop blocks, four templates, four themes and social cards |

Use the switch next to the logo to change editors. Each editor saves a separate draft in the current browser. Switching does not transfer or delete content. Classic keeps its original storage key, `bento_folio_v2`. Studio uses `bento.studio.v2`.

### Bring a Classic portfolio into Studio

1. Export `portfolio.json` from Classic.
2. In Studio, use **Export** to download a backup of any current draft.
3. Choose **Export → Import draft** and select the Classic file. Undo restores the previous grid until you reload.

Profile details, availability, skills, GitHub username and project content become Studio blocks. Project links use HTTP or HTTPS. Studio keeps its own styling. Classic-only modes, layouts and project metadata such as stars stay in Classic. The location image is illustrative. Its link opens a map search for the entered location.

Studio JSON drafts reopen in Studio only. HTML exports are finished standalone pages. **Share** creates a social image, with native sharing where supported. It does not publish a portfolio.

### Run both locally

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root. Open [Classic](http://127.0.0.1:8000/) or [Studio](http://127.0.0.1:8000/v2/). Studio needs HTTP to embed local assets during export.

Deploy the repository root as a static site. No build step is required. Keep the v2 folder and its assets together. Check both paths on a preview deployment before promoting it.
