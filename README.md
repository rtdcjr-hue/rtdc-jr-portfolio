# Rodolfo T. Dela Cruz Jr. — Developer Portfolio

Personal portfolio built with **React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React and Framer Motion**.
It is a fully static site: no backend, database, API keys or paid hosting. It deploys to **GitHub Pages** for free.

## Run locally

Requires Node.js 20.19+ (CI uses Node.js 22).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build locally
```

## Editing content

All content lives in `src/data/`. You never need to touch components to update text.

| File | What it holds |
| --- | --- |
| `src/data/profile.ts` | Name, titles, headline, bio, **email, LinkedIn, Facebook, Instagram**, CV path, portrait/avatar images |
| `src/data/projects.ts` | Projects (cards, filters, details modal, "For Sale" list) |
| `src/data/services.ts` | Freelance services section |
| `src/data/stack.ts` | Tech-stack icons under the hero photo (brand icons from `simple-icons`) |
| `src/data/stats.ts` | Hero statistics (computed from the other data files) |
| `src/data/skills.ts` | Skill groups |
| `src/data/experience.ts` | Career timeline |
| `src/data/education.ts` | Education and certifications |
| `src/data/navigation.ts` | Navbar links |

### Placeholders to replace (search for `TODO`)

- Resume: replace `public/cv/Rodolfo_Dela_Cruz_Resume.pdf` (path set by `cvFile` in `profile.ts`).
- `index.html`: uncomment `og:url` / `og:image` once you know your live URL (`public/og-image.jpg` is the share image).

### Services and systems for sale

Edit `src/data/services.ts` to change the service cards; each "Inquire" button opens a modal with a ready-to-copy message and your email and social accounts.
Any project with `ownership: 'for-sale'` automatically gets a "For Sale" badge, appears in the **For Sale** filter tab
and in the "Ready-made systems for sale" list under Services, and its details modal shows an **Inquire about this system** button.

### Images

| File in `src/assets/` | Used for |
| --- | --- |
| `portrait.webp` | Hero photo (960×1280, resized from `picture.jpg`) |
| `profile.jpg` | Avatar in the navbar, contact card and footer |

The original `picture.jpg` is kept but not bundled. If you replace a photo,
export a web-sized copy (e.g. WebP, ~1000px wide) and point the import in `profile.ts` to it.

### Adding a project

Append an object to the array in `src/data/projects.ts`:

```ts
{
  id: 'my-new-system',                 // unique, URL-safe
  title: 'My New System',
  subtitle: 'Optional full name',
  category: 'Enterprise Information System',
  group: 'systems',                    // filter tab: 'systems' | 'ai-data' | 'detection' | 'academic'
  featured: true,                      // optional: wide card at the top of "All"
  ownership: 'for-sale',               // optional: 'philrice' (Owned by PhilRice badge) | 'for-sale' (For Sale badge + inquiry)
  mockup: 'dashboard',                 // placeholder style: 'web' | 'dashboard' | 'table' | 'chat' | 'scan' | 'mobile'
  icon: Layers,                        // any lucide-react icon (import it at the top)
  summary: 'One or two sentences shown on the card.',
  description: 'Optional longer text for the details modal.',
  role: 'Developer',
  technologies: ['Laravel', 'PostgreSQL', 'React'],
  features: ['Feature one', 'Feature two'],
  image: myNewSystemImg,               // optional; import from src/assets/projects/<project>/cover.webp
  links: [{ label: 'Live site', url: 'https://…' }], // optional
}
```

Until `image` is set, each card shows an illustrated placeholder (labeled "Screenshot soon") whose
layout follows `mockup` and whose colors are derived from the project `id`, so every card looks distinct.
Empty `technologies` or `features` show "To be added" in the modal instead of invented content.

## Deploying to GitHub Pages (₱0)

The workflow at `.github/workflows/deploy.yml` builds with Node.js 22 and publishes `dist/` on every push to `main`.

1. **Create a repository** on GitHub, e.g. `rtdc-jr-portfolio` (public, so Pages is free).
2. **Push this project** to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/rtdc-jr-portfolio.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**, and under **Build and deployment → Source** choose **GitHub Actions**.
4. Open the **Actions** tab and wait for **Deploy to GitHub Pages** to finish (re-run it once if the first run happened before step 3).
5. Your site is live at `https://<your-username>.github.io/rtdc-jr-portfolio/`.

Later updates: edit, commit, `git push` — the site redeploys automatically. You can also trigger it manually from the Actions tab (**Run workflow**).

### Why it works on any repo name

`vite.config.ts` uses a relative base (`./`), so asset URLs work under `/<repo>/`, at a user site
(`<username>.github.io`) or on a custom domain without changes. The site is a single page with
in-page anchors and a modal for project details, so there is no client-side router and no GitHub Pages
404 problem on refresh. If you ever need an absolute base: `VITE_BASE=/rtdc-jr-portfolio/ npm run build`.

## Project structure

```
src/
  components/   Navbar, Hero, About, Skills, Projects, ProjectCard, ProjectDetails,
                ProjectImage, Experience, Education, Contact, Footer + small helpers
  assets/       portrait and avatar images
  data/         profile, projects, skills, experience, education, navigation, types
  App.tsx       Page composition
  main.tsx      Entry point
  index.css     Tailwind import + light/dark design tokens
public/         favicon.svg, og-image.jpg, .nojekyll; put cv/ here (project screenshots live in src/assets/projects/)
```

## Notes

- **Contact**: the site is static, so the contact section links to email and social profiles. There is no contact form.
- **Theme**: always opens in light mode (blue accent). Dark mode is only remembered after a visitor clicks the toggle (`portfolio-theme` in `localStorage`).
- **Motion**: 3D scroll entrance on project and skill cards (`components/motion/ScrollTilt.tsx`), hero parallax, mouse tilt on cards, a scroll progress bar and a timeline that draws as you scroll. All of it turns off automatically for visitors with "reduce motion" enabled.
- **Accessibility**: skip link, semantic landmarks, labeled icon buttons, focus-trapped modal (Escape closes), and animations disabled for users who prefer reduced motion.
