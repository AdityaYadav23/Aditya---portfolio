# Aditya Yadav — Portfolio Website

A world-class Data Analyst portfolio built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework:** Next.js 14 (App Router, Static Export)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Deployment:** Vercel (recommended)

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout with SEO metadata
│   ├── page.tsx          # Main page (assembles all sections)
│   └── globals.css       # Global styles + Tailwind + Google Fonts
├── components/
│   ├── ui/
│   │   ├── Navbar.tsx    # Sticky nav with active section tracking
│   │   └── Footer.tsx    # Footer with social links
│   └── sections/
│       ├── HeroSection.tsx
│       ├── AboutSection.tsx
│       ├── SkillsSection.tsx
│       ├── ProjectsSection.tsx
│       ├── ExperienceSection.tsx
│       ├── CertificationsSection.tsx
│       ├── ResumeSection.tsx
│       └── ContactSection.tsx
└── lib/
    ├── data.ts           # All portfolio content (edit this file)
    └── utils.ts          # Input validation & sanitization
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Add your resume PDF

Place your resume at:
```
public/resume.pdf
```

### 3. Add your profile photo (optional)

Place a photo at:
```
public/profile.jpg
```

Then in `HeroSection.tsx`, replace the placeholder div with:
```tsx
<Image src="/profile.jpg" alt="Aditya Yadav" fill className="object-cover" />
```

### 4. Customize content

Edit `src/lib/data.ts` to update:
- Projects (add real GitHub/demo links)
- Skills and proficiency levels
- Certifications
- Experience

### 5. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 6. Build for production

```bash
npm run build
```

## Deploy to Vercel (Recommended)

### Option A: GitHub + Vercel (best)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repository
4. Vercel auto-detects Next.js — click **Deploy**
5. Your site is live at `yourname.vercel.app`

### Option B: Vercel CLI

```bash
npm install -g vercel
vercel
```

### Custom Domain

In Vercel dashboard → Settings → Domains → add your domain (e.g. `adityayadav.dev`)

## Contact Form

The contact form currently opens the user's email client via `mailto:`. For a production backend:

1. Create a Vercel serverless function at `src/app/api/contact/route.ts`
2. Use Resend, SendGrid, or Nodemailer
3. Store your API key in Vercel Environment Variables (never in code)

## Security

- ✅ Input validation (name, email, message length)
- ✅ Input sanitization (XSS prevention)
- ✅ No API keys exposed in client code
- ✅ Environment variable support
- ✅ `rel="noopener noreferrer"` on all external links

## SEO

- ✅ Meta title and description
- ✅ Open Graph tags
- ✅ Twitter card
- ✅ Robots meta
- ✅ Semantic HTML (section, article, nav, header, main)
- ✅ Alt text on images
- ✅ ARIA labels on icon buttons

## Accessibility

- ✅ `prefers-reduced-motion` respected
- ✅ Focus-visible styles
- ✅ ARIA labels on all icon-only buttons
- ✅ Semantic landmark elements
- ✅ Color contrast compliant
