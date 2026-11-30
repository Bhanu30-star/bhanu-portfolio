# Bhanu Bansal — Personal Portfolio

A full-stack personal portfolio monorepo built with **React 18 + Vite + TypeScript + Tailwind CSS + Framer Motion** on the frontend and **NestJS + TypeScript + Swagger + Nodemailer** on the backend.

---

## Folder Structure

```text
bhanu-portfolio/
├── backend/
│   ├── src/
│   │   ├── assets/
│   │   │   └── resume.pdf            # Resume PDF served by GET /api/resume
│   │   ├── contact/
│   │   │   ├── dto/create-contact.dto.ts
│   │   │   ├── contact.controller.ts
│   │   │   ├── contact.module.ts
│   │   │   └── contact.service.ts
│   │   ├── data/
│   │   │   ├── experience.json
│   │   │   ├── projects.json
│   │   │   └── skills.json
│   │   ├── portfolio/
│   │   │   ├── portfolio.controller.ts
│   │   │   ├── portfolio.module.ts
│   │   │   └── portfolio.service.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── .env.example
│   ├── .eslintrc.js
│   ├── .prettierrc
│   ├── nest-cli.json
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── resume.pdf                # Place your actual resume PDF here
│   ├── src/
│   │   ├── assets/images/            # Profile photo, company logos, project previews
│   │   ├── components/               # Navbar, Footer, Toast, ProjectModal, etc.
│   │   ├── data/                     # Editable TS data files (profile, experience, projects, skills, education)
│   │   ├── hooks/                    # useTheme, usePortfolioData
│   │   ├── sections/                 # Hero, About, Skills, Experience, Projects, Education, Achievements, Contact
│   │   ├── services/api.ts           # Axios API client
│   │   ├── types/portfolio.ts
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── .env.example
│   ├── .eslintrc.cjs
│   ├── .prettierrc
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
└── README.md
```

---

## Local Setup & Run

### 1. Backend (NestJS)

```bash
cd bhanu-portfolio/backend
npm install
cp .env.example .env
# Edit .env with your SMTP credentials (for example Gmail App Password)
npm run start:dev
```

- API Base URL: `http://localhost:5000/api`
- Swagger Docs: `http://localhost:5000/api/docs`

### 2. Frontend (React + Vite)

```bash
cd bhanu-portfolio/frontend
npm install
cp .env.example .env
npm run dev
```

- Frontend URL: `http://localhost:5173`

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
| --- | --- | --- |
| `PORT` | Backend server port | `5000` |
| `FRONTEND_URL` | Allowed CORS origin(s), comma-separated | `http://localhost:5173` |
| `SMTP_HOST` | SMTP server host | `smtp.gmail.com` |
| `SMTP_PORT` | SMTP port (`587` TLS / `465` SSL) | `587` |
| `SMTP_USER` | SMTP username / email | `your-email@gmail.com` |
| `SMTP_PASS` | SMTP password / app password | `your-app-password` |
| `CONTACT_TO_EMAIL` | Destination email for contact form | `bhanubxn2004@gmail.com` |

### Frontend (`frontend/.env`)

| Variable | Description | Example |
| --- | --- | --- |
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |

---

## Replacing Placeholder Assets

1. **Resume PDF:** Replace `frontend/public/resume.pdf` and `backend/src/assets/resume.pdf` with your actual resume PDF.
2. **Photos & Logos (`frontend/src/assets/images/`):**
   - `profile-placeholder.svg` — replace with your profile photo (update the import in `src/sections/HeroSection.tsx`).
   - `zucol-logo.svg` & `appyzie-logo.svg` — replace with company logos (update imports in `src/sections/ExperienceSection.tsx`).
   - `bthawk-preview.svg` & `skillar-preview.svg` — replace with project screenshots (update imports in `src/sections/ProjectsSection.tsx` and `src/components/ProjectModal.tsx`).

---

## Deployment

### Backend on Render

1. Push `bhanu-portfolio` to GitHub.
2. On [Render](https://render.com), create a **New Web Service** connected to your repository.
3. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm run start:prod`
4. Add environment variables (`PORT`, `FRONTEND_URL` set to your Vercel URL, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO_EMAIL`).

### Frontend on Vercel

1. On [Vercel](https://vercel.com), import the same GitHub repository.
2. Configure:
   - **Root Directory:** `frontend`
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add environment variable:
   - `VITE_API_URL=https://<your-render-service>.onrender.com/api`
4. Deploy and update `FRONTEND_URL` on Render with your live Vercel URL.
