# Israr Ahmed — Portfolio

Personal portfolio of **Israr Ahmed**, Backend AI Engineer & Python Developer based in Karachi, Pakistan.

🔗 **Live:** [israr151.netlify.app](https://israr151.netlify.app)

## Stack

- **React 19** + **Vite 7**
- **Tailwind CSS v4** (design tokens in `src/styles/index.css`)
- **Motion** for scroll reveals and micro-interactions (respects `prefers-reduced-motion`)
- **lucide-react** icons
- **Netlify Forms** for the contact form

## Getting started

```bash
git clone https://github.com/IsrarSoomro60/My_Portfolio.git
cd My_Portfolio
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
```

Requires Node.js 20.19+.

## Editing content

All text, links, projects, experience and certificates are in **[`src/data/content.js`](src/data/content.js)** — edit that file; no component changes needed.

- Add a certificate link: set `url` on an item in `certifications`.
- Add a project repo/demo: set `repo` / `demo` (use `null` to hide).
- Replace the photo: overwrite `public/images/israr-480.webp` and `public/images/israr-800.webp`.
- Replace the résumé: overwrite `public/resume.pdf`.

## Project structure

```text
public/                      static assets served as-is
  images/                    portraits (israr-480/800.webp) & OG image
  favicon.svg                site favicon
  resume.pdf                 downloadable résumé
src/
  components/
    layout/                  global chrome (Navbar, Footer)
    sections/                page sections (Hero, About, Skills, Projects, …)
    ui/                      shared primitives (Reveal, SectionHeader, BrandIcons, …)
  data/
    content.js               single source of truth for portfolio content
  hooks/
    useActiveSection.js      scroll-spy hook for active nav state
  styles/
    index.css                Tailwind v4 theme tokens + global styles
  App.jsx                    root layout & section composition
  main.jsx                   React entry point
jsconfig.json                path alias (@/* -> src/*) for editor IntelliSense
netlify.toml                 Netlify build & headers configuration
vite.config.js               Vite build config & @ alias
```

## Deployment (Netlify)

`netlify.toml` configures everything: build command `npm run build`, publish directory `dist`.
Link the GitHub repo in Netlify (**Site configuration → Build & deploy → Link repository**) to deploy automatically on every push to `main`.
Contact-form submissions appear under **Forms** in the Netlify dashboard — enable email notifications there.

## Contact

- Email: israr.ahmed.se27@gmail.com
- LinkedIn: [linkedin.com/in/israrahmedsoomro](https://linkedin.com/in/israrahmedsoomro)
- GitHub: [github.com/IsrarSoomro60](https://github.com/IsrarSoomro60)
