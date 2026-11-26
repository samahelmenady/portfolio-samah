# Samah Elmenady — Generative AI Engineer Portfolio

A Next.js, TypeScript, and Tailwind CSS portfolio built on the **Pitch Black Swiss** template (MIT License, [dev-sufyaan](https://github.com/dev-sufyaan/Portfolio-Pitch-Black-Swiss)), customized for **Samah Elmenady**, Generative AI Engineer.

## Features

- **Pitch Black Swiss Aesthetic:** Editorial typography (`Playfair Display` / `Inter`), subtle film-grain overlay, smooth Lenis scrolling, and interactive glowing borders.
- **Selected AI Systems:** Five featured projects (`MedRAX`, `Cymbal Paint Agent`, `Roeya`, `Sage`, `EGY Development`) with interactive case-study modals, system workflows, and verified repository/demo links.
- **AI Engineering Workflow:** Five-stage animated timeline from Problem Definition to Integration & Deployment.
- **Skills, Experience & Education:** Categorized engineering disciplines and a `TracingBeam` timeline for training, internships, and B.Sc. in Artificial Intelligence.
- **Verified Certifications:** Full-screen certificate previews with direct Coursera and Udemy credential verification links.

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build & Verification

```bash
# Type check
npx tsc --noEmit

# Lint
npm run lint

# Production build
npm run build

# Start production server
npm start
```

## Updating Portfolio Content

All personal information, projects, experience, education, skills, workflow stages, and certifications are centralized in [`data/portfolio.ts`](./data/portfolio.ts). Static assets are served from `public/`:

- `public/images/projects/` — Project screenshots
- `public/images/certificates/` — Certificate images
- `public/resume/Samah_Elmenady_CV.pdf` — Downloadable resume PDF

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/).
3. Vercel automatically detects Next.js (`npm run build`) and deploys the production bundle.
