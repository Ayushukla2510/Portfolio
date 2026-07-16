# Build Spec: Ayush Shukla — Portfolio Website + Admin Dashboard

> **Purpose of this document**: This is a complete build prompt for an AI coding agent (Claude Code, Cursor, etc.) to build a full-stack personal portfolio website with an admin dashboard, backed by MongoDB. Follow it section by section. Ask for clarification only if something is truly ambiguous — otherwise use the sensible defaults stated here.

---

## 1. Project Overview

Build a two-part application:

1. **Public Portfolio Site** — a polished, animated, professional single-scroll (or multi-page) portfolio showcasing the owner's experience, projects, skills, and achievements. Content is **not hardcoded** — it is fetched from a MongoDB database via an API.
2. **Admin Dashboard** — a private, authenticated page where the owner can log in and edit every piece of content that appears on the public site (bio, experience entries, projects, skills, achievements, education, contact links, resume file, etc.) without touching code.

Content changes made in the dashboard should reflect on the public site immediately (or after a simple revalidation/refetch).

---

## 2. Design Direction — "Light, but not cringe"

This is the most important non-functional requirement. Avoid generic AI-generated portfolio clichés. Specifically:

**Do:**
- Light background (off-white / warm white, e.g. `#FAFAF8` or `#F7F7F5`), not pure `#FFFFFF` (too clinical).
- One confident accent color used sparingly (e.g. a deep indigo, forest green, or burnt orange) — not the default purple/blue SaaS gradient.
- Strong, distinctive typography: pair a serif or characterful display font for headings (e.g. "Fraunces", "Instrument Serif", "Playfair Display") with a clean sans for body (e.g. "Inter", "Geist", "Satoshi"). Avoid default system fonts and avoid Poppins/Roboto (overused, "cringe" in this context).
- Generous whitespace, clear grid, restrained shadows (soft, low-opacity only).
- Motion that is **purposeful**: subtle fade/slide-in on scroll, smooth hover micro-interactions, a tasteful cursor or magnetic-button effect if used — never bouncy/cartoonish easing, never more than 2–3 animation "gimmicks" total.
- Real content hierarchy: name + role first, one clear CTA (View Resume / Contact), then experience → projects → skills → achievements → education → contact.

**Don't:**
- No neon gradients, no glassmorphism overload, no confetti/particle backgrounds, no typewriter-effect names, no rainbow skill bars, no emoji as bullet icons, no "Hi 👋 I'm..." intros, no stock 3D astronaut/blob illustrations.
- No autoplay sound, no aggressive parallax that causes jank.
- Avoid pure black text on pure white; use a near-black (`#1A1A1A`) for text.

**Reference feel:** think of the calm confidence of a design studio site or a well-typeset editorial page — not a "hire-me flashy" template.

Read `frontend-design` conventions if using an AI IDE with a design skill available; otherwise follow the rules above strictly.

---

## 3. Tech Stack

| Layer | Choice | Notes |
|---|---|---|
| Frontend | **Next.js 14+ (App Router)** + TypeScript | SSR/ISR for fast, SEO-friendly portfolio; also hosts the dashboard under a protected route |
| Styling | **Tailwind CSS** + a small set of custom CSS variables for theme tokens | Keep design tokens (colors, fonts, spacing) centralized in `tailwind.config.ts` |
| Animation | **Framer Motion** (scroll reveals, page transitions, hover states) | Keep durations 200–500ms, easing `easeOut`/custom cubic-bezier, respect `prefers-reduced-motion` |
| Backend/API | Next.js Route Handlers (`/app/api/*`) — no separate backend service needed | Alternative: standalone Express server if agent prefers a decoupled API; default to Next.js API routes for simplicity |
| Database | **MongoDB** (Atlas free tier or local) via **Mongoose** | See schema in Section 6 |
| Auth (dashboard only) | **NextAuth.js (Auth.js) with Credentials provider**, or a simple JWT + hashed password (bcrypt) stored in an `Admin` collection | Single-user auth is enough — this is a personal dashboard, not multi-tenant |
| File storage (resume PDF, images) | **Cloudinary** (free tier) — matches a tool already used in the resume's projects, so credentials/logic will feel familiar | Store only the returned URL in MongoDB, not binary blobs |
| Deployment target | Vercel (frontend+API) + MongoDB Atlas | Mention `.env.example` for required keys |
| Forms/validation | **Zod** for schema validation on both client and API routes | |
| Icons | **lucide-react** | Avoid emoji icons |

---

## 4. Information Architecture

### 4.1 Public Site Routes
- `/` — Home: Hero, About/Summary, Experience, Projects, Skills, Achievements, Education, Contact (all sections on one scrollable page with anchor nav; smooth-scroll nav bar that highlights active section)
- `/resume` — Optionally a dedicated route that renders/downloads the latest uploaded resume PDF (button also available in Hero and Nav)
- `/projects/[slug]` — Optional: individual project detail page for deeper case studies (only build if project entries have a `detailed` flag/content — otherwise projects are just cards linking out to GitHub)

### 4.2 Dashboard Routes (all protected, prefixed `/dashboard`)
- `/dashboard/login` — Login form
- `/dashboard` — Overview / quick links to each editable section
- `/dashboard/profile` — Edit name, title/role, tagline, summary, contact info, social links (LinkedIn, LeetCode, GFG, GitHub, email, phone), profile photo
- `/dashboard/experience` — CRUD list of work experience entries
- `/dashboard/projects` — CRUD list of projects (with tech tags, bullet points, links)
- `/dashboard/skills` — CRUD skill categories and individual skills
- `/dashboard/achievements` — CRUD achievement bullet points
- `/dashboard/education` — CRUD education entries
- `/dashboard/resume` — Upload/replace resume PDF (stored via Cloudinary, URL saved to DB)
- `/dashboard/settings` — Change password, theme accent color toggle (optional nice-to-have)

All dashboard writes go through validated API routes protected by session/JWT middleware. Public GET endpoints are open (read-only) so the portfolio can render without auth.

---

## 5. Content to Seed Initially (from resume)

Use this as the **seed data** / first admin entry so the site isn't empty on first run. The agent should write a `seed.ts` / `seed.js` script that populates MongoDB with this content on first setup.

**Profile**
- Name: Ayush Shukla
- Role/Title: Software Development Engineer
- Phone: +91 8112725572
- Email: ayushukla2510@gmail.com
- Links: LinkedIn, LeetCode, GFG (GeeksforGeeks) — placeholder URLs, editable in dashboard
- Summary: Software Development Engineer with 1 year of experience at Cognizant, specializing in Java, Spring Boot, and reactive microservices. Built and deployed backend systems serving 100,000+ users with 99.9% uptime. Experienced in leveraging AI-assisted development tools to accelerate delivery while ensuring code quality and correctness. Solved 1000+ DSA problems with a LeetCode rating of 1871 (Top 5%) and Global Rank under 340 in contests.

**Skills** (group by category)
- Backend Development: Java, Spring Boot, Spring WebFlux, Spring Security, REST APIs, JPA, Hibernate, Microservices
- Frontend Development: React.js, Redux, JavaScript, Tailwind CSS, HTML, CSS
- Database: MySQL, MongoDB, Query Optimization
- Tools & Practices: Git, GitHub, Docker, Maven, Postman, GitHub Copilot (AI-assisted coding)
- Testing: JUnit, Mockito, Postman API Testing
- CS Concepts: OOP, DSA, System Design, Async Architecture, Multi-tiered Systems

**Experience**
- Company: Cognizant
- Role: (title implied — use "Software Development Engineer" unless dashboard owner edits)
- Stack tags: Java, Spring Boot, REST APIs, React.js, Microservices
- Duration: July 2025 – Present
- Bullets:
  - Designed reactive RESTful APIs using Spring WebFlux, reducing client integration time by 30% and API response times by 25% on high-traffic endpoints.
  - Enhanced MS SQL and MongoDB performance through query optimization and indexing, supporting systems with 99.9% uptime.
  - Built React.js interfaces simplifying workflows for 100,000+ users, using GitHub Copilot and AI code-review tools to speed up development while validating AI-generated code.
  - Led sprint planning, task coordination, and junior developer mentoring across Agile delivery cycles.
  - Contributed to microservices architecture decisions for scaling in high-traffic production environments.

**Projects**
1. **Automobile Resale Platform** — Java, Spring Boot, Spring WebFlux, Microservices, JPA, MongoDB
   - Built scalable microservices for a used-car marketplace serving 50,000+ users.
   - Implemented Spring WebFlux reactive backend, boosting throughput by 40% via non-blocking I/O.
   - Optimized listing/booking/inventory APIs, cutting response time by 25%.
   - Integrated third-party verification and notification services with centralized error handling.
   - Wrote JUnit/Mockito tests covering input validation and edge cases.
2. **Resume Builder** — Spring Boot, Spring Security, MongoDB, REST API Development (GitHub link placeholder)
   - Built secure backend APIs for resume creation, update, deletion, and template management with MongoDB.
   - Integrated JWT authentication using Spring Security and email verification for registration/login.
   - Enabled premium subscriptions via Razorpay payment gateway and Cloudinary for image storage.
   - Developed resume image upload (Cloudinary) and email-as-attachment functionality for recruiters.
3. **AI Email Reply Generator** — Spring Boot, Spring WebFlux, Chrome Extension Development (GitHub link placeholder)
   - Built scalable async APIs using Spring WebFlux following distributed system design patterns.
   - Integrated AI services via RESTful APIs for fast, efficient response generation.
   - Developed a Chrome Extension (JavaScript) adding an "AI Reply" button inside Gmail's inbox.

**Achievements**
- Solved 1000+ DSA problems across LeetCode, CodeChef, and GeeksforGeeks.
- Peak rating: 1618 (3★) on CodeChef, 1871 on LeetCode (Top 5%).
- Global Rank 340, 631 in LeetCode Contests among 35,000+ participants.
- Global Rank 120, 251, 338 in CodeChef Contests among 25,000+ participants.

**Education**
- JSS Academy of Technical Education, Noida, Uttar Pradesh
- Bachelor of Technology — Information Technology, 8.0 CGPA
- November 2021 – May 2025

---

## 6. MongoDB Schema (Mongoose Models)

Design one flexible `Portfolio` document (singleton, since this is a single-owner site) OR normalized collections. **Use normalized collections** for cleaner CRUD in the dashboard:

```
/models
  Admin.ts        // { email, passwordHash }
  Profile.ts      // singleton document
  Experience.ts
  Project.ts
  SkillCategory.ts
  Achievement.ts
  Education.ts
```

**Profile** (singleton — only one document ever exists)
```ts
{
  name: string
  role: string
  tagline: string           // short one-liner for hero
  summary: string           // paragraph for About section
  email: string
  phone: string
  location?: string
  socials: {
    linkedin?: string
    github?: string
    leetcode?: string
    gfg?: string
    twitter?: string
  }
  profileImageUrl?: string  // Cloudinary URL
  resumeUrl?: string        // Cloudinary URL to latest PDF
  accentColor?: string      // hex, editable in dashboard settings, default indigo
  updatedAt: Date
}
```

**Experience**
```ts
{
  company: string
  role: string
  startDate: string          // e.g. "July 2025"
  endDate: string             // "Present" or a date
  techTags: string[]
  bullets: string[]
  order: number               // for manual reordering in dashboard (drag-and-drop)
  createdAt, updatedAt
}
```

**Project**
```ts
{
  title: string
  techTags: string[]
  bullets: string[]
  githubUrl?: string
  liveUrl?: string
  featured: boolean           // show prominently on homepage
  order: number
  createdAt, updatedAt
}
```

**SkillCategory**
```ts
{
  category: string            // e.g. "Backend Development"
  skills: string[]            // e.g. ["Java", "Spring Boot", ...]
  order: number
}
```

**Achievement**
```ts
{
  text: string
  order: number
}
```

**Education**
```ts
{
  institution: string
  degree: string
  field: string
  cgpaOrGrade?: string
  location?: string
  startDate: string
  endDate: string
  order: number
}
```

**Admin**
```ts
{
  email: string
  passwordHash: string
  createdAt: Date
}
```

---

## 7. API Endpoints

All under `/app/api/...`. Public `GET`s are unauthenticated; all `POST/PUT/PATCH/DELETE` require a valid admin session (middleware checks JWT/session cookie).

```
POST   /api/auth/login              — admin login, returns session cookie
POST   /api/auth/logout

GET    /api/profile                 — public
PUT    /api/profile                 — admin only

GET    /api/experience              — public, sorted by order
POST   /api/experience              — admin only
PUT    /api/experience/:id          — admin only
DELETE /api/experience/:id          — admin only

GET    /api/projects
POST   /api/projects
PUT    /api/projects/:id
DELETE /api/projects/:id

GET    /api/skills
POST   /api/skills
PUT    /api/skills/:id
DELETE /api/skills/:id

GET    /api/achievements
POST   /api/achievements
PUT    /api/achievements/:id
DELETE /api/achievements/:id

GET    /api/education
POST   /api/education
PUT    /api/education/:id
DELETE /api/education/:id

POST   /api/upload                  — admin only, handles image/PDF upload to Cloudinary, returns URL
```

Use Zod schemas per resource for request validation; return consistent `{ success, data, error }` JSON shape.

---

## 8. Public Site — Section-by-Section Spec

1. **Nav bar** — sticky, transparent-to-solid on scroll, links to each section, active-section highlight, resume download button (accent color), mobile hamburger menu with slide-in drawer.
2. **Hero** — Name (large display font), role/title, one-line tagline, two CTAs ("Download Resume", "Contact Me"). Subtle entrance animation (staggered fade+slide-up on load, not on every scroll).
3. **About/Summary** — profile summary paragraph, optionally profile photo, animated on scroll-into-view (fade+slide, once only — don't re-trigger on scroll up/down repeatedly).
4. **Experience** — vertical timeline or clean stacked cards; company, role, duration, tech tags as small pills, bullet achievements. Reveal each item on scroll with slight stagger.
5. **Projects** — grid of cards (2–3 columns desktop, 1 mobile); each card: title, tech tags, 2–3 top bullets, GitHub/live links with icon buttons; hover = subtle lift + shadow, no tilt/3D gimmicks.
6. **Skills** — grouped by category, rendered as clean pill/tag clusters (not progress bars/percentages — those are hard to justify and read as "cringe").
7. **Achievements** — short list with a subtle icon (trophy/star from lucide, in accent color, used once per line, not decorative repetition).
8. **Education** — single clean entry/card, institution, degree, dates, CGPA.
9. **Contact/Footer** — email, phone, social icons, small "built with" or copyright line. Simple mailto/tel links; do not build a contact form backend unless requested (adds scope — flag this as optional).

All content in sections 3–8 is fetched from the API at build/request time (use ISR with a short revalidate window, e.g. 60s, so dashboard edits show up quickly without a full redeploy).

---

## 9. Admin Dashboard Spec

- Clean, minimal internal-tool aesthetic — can reuse the same design tokens but doesn't need to be as "designed" as the public site. Sidebar nav + content area is fine.
- Login page: email + password, show error on failure, redirect to `/dashboard` on success.
- Each content type gets a list view (table/cards) + add/edit form (modal or dedicated route) + delete with confirmation.
- Drag-and-drop or simple up/down arrows to reorder items that have an `order` field (Experience, Projects, Skills, Achievements, Education).
- Image/PDF upload fields use a drag-and-drop uploader that calls `/api/upload` and stores the returned Cloudinary URL.
- Autosave or explicit "Save" button — explicit Save is simpler and safer for a first build.
- Show a "Last updated" timestamp and a "View live site" link in the dashboard header.

---

## 10. Security Notes
- Hash admin password with bcrypt (never store plaintext).
- Protect all mutating API routes with middleware that verifies the session/JWT.
- Rate-limit the login endpoint (basic in-memory or simple delay is fine for a personal site).
- Store all secrets (`MONGODB_URI`, `NEXTAUTH_SECRET`/`JWT_SECRET`, `CLOUDINARY_*` keys) in `.env.local`; provide a `.env.example` with placeholder values.
- Sanitize/validate all admin inputs server-side even though it's single-user (defense in depth).

---

## 11. Project Structure (suggested)

```
/app
  /(public)
    page.tsx                 — homepage with all sections
    /resume/page.tsx
  /dashboard
    layout.tsx                — auth guard wrapper
    page.tsx
    /login/page.tsx
    /profile/page.tsx
    /experience/page.tsx
    /projects/page.tsx
    /skills/page.tsx
    /achievements/page.tsx
    /education/page.tsx
    /resume/page.tsx
  /api
    /auth/...
    /profile/route.ts
    /experience/route.ts
    /experience/[id]/route.ts
    /projects/route.ts
    /projects/[id]/route.ts
    /skills/route.ts
    /skills/[id]/route.ts
    /achievements/route.ts
    /achievements/[id]/route.ts
    /education/route.ts
    /education/[id]/route.ts
    /upload/route.ts
/components
  /public       — Nav, Hero, About, Experience, Projects, Skills, Achievements, Education, Footer
  /dashboard    — Sidebar, DataTable, FormModal, Uploader
  /ui           — shared buttons, inputs, cards (small local design system)
/lib
  db.ts          — Mongoose connection helper (cached for serverless)
  auth.ts        — session/JWT helpers
  cloudinary.ts
  validators/    — Zod schemas per resource
/models          — Mongoose schemas (Section 6)
/scripts
  seed.ts        — seeds DB with content from Section 5
.env.example
```

---

## 12. Build Order (recommended steps for the agent)

1. Scaffold Next.js + TypeScript + Tailwind project; set up design tokens (fonts, colors) per Section 2.
2. Set up MongoDB connection (`lib/db.ts`) and all Mongoose models (Section 6).
3. Write and run `seed.ts` to populate initial content (Section 5).
4. Build public read-only API routes; confirm data flows correctly with a quick test page.
5. Build the static/animated public site sections against real seeded data (Section 8).
6. Add admin auth (login route, session/JWT, password hashing) and seed one `Admin` user via the seed script (from an env-provided email/password, don't hardcode).
7. Build dashboard CRUD pages one resource at a time, wiring to the protected API routes.
8. Add Cloudinary upload for profile image and resume PDF.
9. Polish animations (Framer Motion), responsiveness, and accessibility (focus states, alt text, `prefers-reduced-motion`, semantic HTML).
10. Add `.env.example`, README with setup instructions (Mongo URI, Cloudinary keys, admin bootstrap credentials), and verify a clean `npm install && npm run dev` works end to end.

---

## 13. Acceptance Criteria

- [ ] Public site renders all content from MongoDB, not hardcoded strings.
- [ ] Site looks distinct from generic AI portfolio templates — passes the "light, not cringe" bar from Section 2.
- [ ] Scroll/entrance animations are smooth, subtle, and don't jank on mobile.
- [ ] Dashboard requires login; unauthenticated users cannot reach `/dashboard/*` or hit mutating API routes.
- [ ] Every section on the public site (Profile, Experience, Projects, Skills, Achievements, Education) is fully editable from the dashboard, including add/edit/delete/reorder.
- [ ] Resume PDF and profile photo can be uploaded/replaced from the dashboard and reflect on the public site.
- [ ] Site is responsive (mobile, tablet, desktop) and reasonably accessible.
- [ ] `.env.example` and README make local setup (including MongoDB + Cloudinary + admin bootstrap) reproducible.

---

## 14. Open Questions for the Owner (flag, don't block on)

- Exact company title/designation at Cognizant (resume implies "Software Development Engineer" but doesn't state it explicitly under the Experience heading) — confirm exact wording.
- Real URLs for LinkedIn, LeetCode, GFG, and GitHub profile, plus GitHub links for the two projects currently marked "GitHub" without a URL in the resume.
- Whether a contact form (with email-sending backend, e.g. Resend/Nodemailer) is wanted, or mailto/tel links are sufficient.
- Preferred accent color (default to a deep indigo `#3730A3` or forest green `#1F4D3A` if no preference given).
