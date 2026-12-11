# Siddhi Agrawal — Interactive Cardboard Claw Portfolio

An independent React + Vite reconstruction of the interactive 3D cardboard box portfolio (**"Siddhi Agrawal — A box of ideas"**), built with CSS 3D transforms, inline SVG mechanics, GSAP animations, and Lucide icons.

## Tech Stack

- **React 19** + **Vite 8**
- **GSAP** (`gsap`) for claw movement, box pickup/morphing, door swing, and content reveal timelines
- **CSS 3D Transforms** for the seven interactive cardboard boxes
- **Inline SVG** for the mechanical claw, velocity-swayed pink coiled cable, and box stickers
- **Lucide React** (`lucide-react`) for icons

## Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Production Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## Project Structure

- `index.html` — Metadata, Fontshare (`Clash Display`, `Cabinet Grotesk`), and Google Fonts (`Instrument Serif`)
- `public/favicon.svg` & `public/manifest.webmanifest` — Site icon and web manifest
- `src/data/boxes.js` — Coordinates, 3D angles, labels, and header nav configuration for the 7 boxes
- `src/data/contact.js` — Editable email, LinkedIn, and GitHub contact links
- `src/data/portfolioContent.js` — Projects, technical toolkit, experience, and achievements content
- `src/engine/clawEngine.js` — Responsive layout math, coiled cable geometry, and GSAP timeline controller
- `src/components/Navbar.jsx` — Top navigation bar
- `src/components/Stage.jsx` — Main interactive stage and keyboard/accessibility handlers
- `src/components/BoxCuboid.jsx` — CSS 3D cardboard box, hinged doors, tape, stamps, and stickers
- `src/components/ClawAssembly.jsx` — Striped rod, chrome hub, prongs, and pink coiled cable SVG
- `src/components/BoxSectionContent.jsx` — Interior views for all 7 portfolio sections
- `src/components/Stickers.jsx` — Box stickers and intro box doodle SVG
- `src/index.css` — Full styling, CSS custom properties, 3D transforms, animations, and mobile responsiveness

## Updating Content & Links

- Edit `src/data/contact.js` to update your Email, LinkedIn, and GitHub links.
- Edit `src/data/portfolioContent.js` to update your projects, experience, skills, achievements, or project `github` / `demo` URLs.
