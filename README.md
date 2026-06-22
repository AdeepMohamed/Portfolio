# Holograph — Futuristic Glass Developer Portfolio

**Holograph** is a high-end, futuristic developer portfolio website featuring deep-space dark backdrops, frosted glass panels, and interactive WebGL shaders. The styling and interaction moments are inspired by the benchmark of `igloo.inc` (scroll-driven storytelling, custom canvas physics, and magnetic cursors).

---

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router) + TypeScript
- **Styling**: Tailwind CSS v4 (inline theme definitions)
- **WebGL Background**: React Three Fiber + `@react-three/drei` (3D particle morphing scene)
- **Physics & Smooth Scroll**: Lenis inertial scroll wrapper
- **Scroll Sequencer**: GSAP + ScrollTrigger (driving horizontal scrolls)
- **UI Animation**: Framer Motion (magnetic physics, 3D flips, modals)

---

## 🛠️ Content Customization

All personal and project metadata is decoupled from structural layout components. You can swap in your real portfolio content by modifying these files:

### 1. Selected Projects Data (`// TODO: replace with your real content`)
Edit [projects.ts](file:///d:/portfolio/src/data/projects.ts):
- Replace mock data items in the `projects` array.
- Fields: `id`, `title`, `description`, `stack` (string arrays), `image` (URL/path), `liveUrl`, `repoUrl`, `year`.

### 2. Certifications & Credentials (`// TODO: replace with your real content`)
Edit [certificates.ts](file:///d:/portfolio/src/data/certificates.ts):
- Replace certificates with your credentials.
- Fields: `id`, `title`, `issuer`, `date`, `image`, `verifyUrl` (direct URL for cryptographic validation).

### 3. Gallery Photo Wall (`// TODO: replace with your real content`)
Edit [photos.ts](file:///d:/portfolio/src/data/photos.ts):
- Add your workspace photos, design assets, or screenshots.
- Fields: `id`, `src` (Unsplash or local files inside `/public`), `caption`, `category` ("Workspace", "Hardware", "Visuals", "Design").

### 4. Personal Information & Terminal CLI
- Open [page.tsx](file:///d:/portfolio/src/app/page.tsx) to modify your developer name, role headers, stats metrics (FPS/Commits), and bio copy.
- Open [GlassTerminal.tsx](file:///d:/portfolio/src/components/GlassTerminal.tsx) to customize terminal command responses (`whoami`, `skills`, `socials`) and set up your email address.

---

## 💻 Development Commands

First, install dependencies:
```bash
npm install
```

Start the local development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the interactive experience.

Verify build output and compile static routes:
```bash
npm run build
```

