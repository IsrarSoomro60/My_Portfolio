# Israr Ahmed — Portfolio

Personal portfolio of **Israr Ahmed**, Backend AI Engineer & Python Developer based in Karachi, Pakistan.

🔗 **Live:** [israr151.netlify.app](https://israr151.netlify.app)

## Stack

- **React 19** + **Vite 7**
- **Tailwind CSS v4** (design tokens in `src/index.css`)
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
- Replace the photo: overwrite `public/israr-480.webp` and `public/israr-800.webp`.
- Replace the résumé: overwrite `public/resume.pdf`.

## Project structure

```
public/            static assets (photo, résumé, favicon, OG image)
src/
  components/      page sections (Hero, Projects, Contact, …)
    ui/            shared primitives (Reveal, SectionHeader, BrandIcons)
  data/content.js  all portfolio content
  hooks/           useActiveSection (scroll-spy)
  index.css        Tailwind theme + design system
legacy/            previous vanilla HTML version (not deployed)
netlify.toml       build settings
```

## Deployment (Netlify)

`netlify.toml` configures everything: build command `npm run build`, publish directory `dist`.
Link the GitHub repo in Netlify (**Site configuration → Build & deploy → Link repository**) to deploy automatically on every push to `main`.
Contact-form submissions appear under **Forms** in the Netlify dashboard — enable email notifications there.

## Contact

- Email: israr.ahmed.se27@gmail.com
- LinkedIn: [linkedin.com/in/israrahmedsoomro](https://linkedin.com/in/israrahmedsoomro)
- GitHub: [github.com/IsrarSoomro60](https://github.com/IsrarSoomro60)
