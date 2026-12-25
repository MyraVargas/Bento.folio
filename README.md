# bento.folio

bento.folio is a free, open-source portfolio generator. Build a portfolio in your browser, preview your work, and export a standalone HTML page you can host anywhere. No account or build step is required.

## Choose your editor

| Editor | Path | Best for |
| --- | --- | --- |
| Classic V1 | `/` | Bold themes, interactive modes, GitHub import and resume tools |
| Studio V2 | `/v2/` | Drag-and-drop blocks, four templates, four themes and social cards |

Use the switch next to the logo to change editors. Each editor saves a separate draft in the current browser. Switching does not transfer or delete content. Classic keeps its original storage key, `bento_folio_v2`. Studio uses `bento.studio.v2`.

## Classic V1

### Quick start

1. Open `index.html` in your browser.
2. Enter your profile and projects manually or import them from GitHub.
3. Choose a theme, layout, and font pairing. Select **Shuffle** to try a new combination.
4. Select **Export HTML** to download your portfolio as `index.html`. Publish the file with GitHub Pages, Netlify Drop, Vercel, or another static host.

### Design and layout

Choose from five themes, four layouts, and four font pairings. Change any of them without re-entering your content.

| Setting | Options |
| --- | --- |
| Theme | Neo-Brutal Pop, Acid Y2K Sticker, Matcha Risograph, Bauhaus Toybox, Pixel Arcade OS |
| Layout | Bento Grid, Split Studio, Poster Gallery, Zine Resume |
| Font pairing | Chunky Pop, Clean Studio, Wide Editorial, Sharp Grotesk |

### Interactive previews

Use **Web** for the standard portfolio preview, or select **Play** to explore your work in three interactive modes.

- **Terminal** lets you explore projects, skills, and contact details with typed commands.
- **Fake OS** presents your portfolio as a desktop with draggable windows.
- **2D Map** turns projects into stations you can visit using WASD, the arrow keys, or on-screen controls.

### Portfolio and career tools

| Tool | What it does |
| --- | --- |
| Roast My Portfolio | Reviews your portfolio and suggests improvements. |
| 7-Second Recruiter View | Simulates which details might stand out during a quick scan. The results are estimates without eye-tracking data. |
| Job Post Tailor | Compares your projects with a job description and reorders them by relevance. |
| GitHub Time Machine | Replays your project history in chronological order. |
| Portfolio Wrapped | Summarizes your work in a shareable card. |
| Ask My Portfolio | Answers questions about your work in a chat interface. |

### Save and export

Classic saves changes automatically in your current browser. Download a copy before clearing browser data or switching devices.

- **Editable draft** — Export `portfolio.json` to back up your work or continue editing in another browser.
- **Résumé** — Select **Print / Save PDF Resume** to print a copy or save a PDF.
- **Website** — Select **Export HTML** to download a standalone page for publishing. Keep the JSON file for future edits.

## Studio V2

Start with the Designer, Developer, Photographer, or Creator template. Select a block to edit its content, drag it to rearrange the grid, and use **Preview** to check desktop and mobile layouts.

### Bring a Classic portfolio into Studio

1. Export `portfolio.json` from Classic.
2. In Studio, use **Export** to download a backup of any current draft.
3. Choose **Export → Import draft** and select the Classic file. Undo restores the previous grid until you reload.

Profile details, availability, skills, GitHub username and project content become Studio blocks. Project links use HTTP or HTTPS. Studio keeps its own styling. Classic-only modes, layouts and project metadata such as stars stay in Classic. The location image is illustrative. Its link opens a map search for the entered location.

Studio JSON drafts reopen in Studio only. HTML exports are finished standalone pages. **Share** creates a social image, with native sharing where supported. It does not publish a portfolio.

## Run both editors locally

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root. Open [Classic](http://127.0.0.1:8000/) or [Studio](http://127.0.0.1:8000/v2/). Studio needs HTTP to embed local assets during export.

Deploy the repository root as a static site. No build step is required. Keep the v2 folder and its assets together. Check both paths on a preview deployment before promoting it.
