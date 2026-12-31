# Theo A — Developer Portfolio

Personal developer portfolio for **Theo A**, built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lenis, and Lucide React.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production build & checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

---

## Content Management (`src/data/portfolio.ts`)

All personal details, skills, projects, experience, achievements, certifications, InviteKart information, and SEO metadata are centralized in **`src/data/portfolio.ts`**. You do not need to edit any component files to update your portfolio content.

### Edit personal information
Update `portfolio.personal` in `src/data/portfolio.ts` (`name`, `role`, `roles`, `positioningStatement`, `aboutParagraphs`, `email`, `location`, `availability`, `availabilityText`, etc.).

### Replace profile photo
Place your portrait image at:
```text
public/theo.jpg
```
(Or place a different file in `public/` and update `portfolio.personal.photo`.) When `public/theo.jpg` is present, the hero section automatically renders the portrait and desktop particle convergence effect.

### Update resume
Place your PDF resume at:
```text
public/resume.pdf
```
(Or update `portfolio.personal.resume`.) When `public/resume.pdf` is present, the Resume buttons in the navbar and hero automatically trigger a direct download.

### Add or remove projects
Edit the `portfolio.projects` array in `src/data/portfolio.ts`:
- Set `featured: true` for large editorial cards, or `featured: false` for supporting grid cards.
- Omit `liveUrl` or `githubUrl` to automatically hide those links.

### Replace project screenshots
1. Add your screenshot to `public/projects/` (for example, `public/projects/skyroute.png`).
2. Add `image: "/projects/skyroute.png"` to the matching project in `src/data/portfolio.ts`.

### Add experience or certifications
- **Experience**: Add an entry to `portfolio.experience`.
- **Certifications**: Add an entry to `portfolio.certifications`. Optional fields (`issueDate`, `image`, `pdfUrl`, `credentialUrl`) are hidden automatically when omitted.

---

## Deployment on Vercel

### 1. Configure deployment URL
Set the environment variable in Vercel (or `.env.local` locally) so Open Graph, canonical URLs, `robots.txt`, and `sitemap.xml` point to your live domain:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### 2. Deploy via Vercel CLI or GitHub
- **GitHub integration**: Push this repository to GitHub, import it in [Vercel](https://vercel.com), and click **Deploy**.
- **Vercel CLI**:
  ```bash
  npx vercel
  npx vercel --prod
  ```

### 3. Connect a custom domain
1. Open your project in the Vercel Dashboard.
2. Go to **Settings → Domains**.
3. Add your custom domain and follow the DNS records (A / CNAME) provided by Vercel.
4. Update `NEXT_PUBLIC_SITE_URL` in **Settings → Environment Variables** to match your custom domain and redeploy.
