# Shamim Akhtar — Modern Glassmorphism Developer Portfolio

A production-ready, responsive developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **React Hook Form**, **Zod**, and **Resend**.

All personal data, technical skills, projects, experience, education, and certifications are extracted strictly from Shamim Akhtar's CV PDFs (excluding sensitive personal data such as date of birth, full street address, and signature) and managed from a single centralized configuration file.

---

## Folder Structure

```text
shamim-portfolio/
├── public/
│   └── Shamim-Akhtar-Resume.pdf        # Sanitized public resume PDF
├── scripts/
│   └── generate-resume.mjs             # Script to regenerate the sanitized PDF
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts        # Resend-backed contact form API (Zod validated)
│   │   ├── globals.css                 # Tailwind v4 + glassmorphism theme variables
│   │   ├── layout.tsx                  # Fonts, SEO/Open Graph metadata, JSON-LD
│   │   ├── page.tsx                    # Main portfolio page
│   │   ├── robots.ts                   # Dynamic robots.txt
│   │   └── sitemap.ts                  # Dynamic sitemap.xml
│   ├── components/
│   │   ├── about-section.tsx           # Biography + Bento Grid highlights
│   │   ├── ambient-background.tsx      # Floating gradient orbs, grid, cursor glow
│   │   ├── certifications-section.tsx  # Certifications & achievements gallery
│   │   ├── contact-section.tsx         # Validated contact form & direct contact card
│   │   ├── experience-education-section.tsx
│   │   ├── footer.tsx                  # Minimalist glass footer + back-to-top
│   │   ├── hero-section.tsx            # Hero intro, rotating roles, profile card
│   │   ├── interactive-cards.tsx       # MagneticWrapper & 3D GlassTiltCard
│   │   ├── navbar.tsx                  # Floating glass navbar + dark/light toggle
│   │   ├── page-loader.tsx             # Initial entrance veil (respects reduced motion)
│   │   ├── projects-section.tsx        # Filterable projects + Case Study modal
│   │   ├── providers.tsx               # Theme context + Framer Motion MotionConfig
│   │   ├── section-heading.tsx         # Consistent animated section headers
│   │   └── skills-section.tsx          # Category-filtered skill glass cards
│   ├── config/
│   │   └── portfolio.ts                # Centralized portfolio content & links
│   └── lib/
│       └── contact-schema.ts           # Shared Zod schema for client & server
├── .env.example                        # Environment variable template
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Local Installation & Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   Fill in `RESEND_API_KEY` (from [Resend](https://resend.com/api-keys)), `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, and `NEXT_PUBLIC_SITE_URL`.

   > **Note on the Contact Form:** The `/api/contact` endpoint does **not** simulate email delivery. If `RESEND_API_KEY` is omitted, the API returns HTTP `503` with a clear prompt for the visitor to use the direct `mailto:` link.

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Type-check, lint, and build for production:**
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   npm start
   ```

---

## Content Management (`src/config/portfolio.ts`)

Update all portfolio text, skills, projects, certifications, and social URLs in `src/config/portfolio.ts`:

- **Profile Photo:** Place an image at `public/images/profile.jpg` and set `personal.avatarUrl: "/images/profile.jpg"`.
- **Social & Project URLs:** Paste valid `https://...` URLs into `personal.socials.github`, `personal.socials.linkedin`, `projects[i].githubUrl`, `projects[i].liveUrl`, or `certifications[i].credentialUrl`. Links only render when valid URLs are present.
- **Sanitized Resume PDF:** Edit `scripts/generate-resume.mjs` and run:
  ```bash
  npm run generate:resume
  ```

---

## Deployment Instructions

### Option 1: Deploy on Vercel (Recommended)

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in the [Vercel Dashboard](https://vercel.com/new) (or run `npx vercel`).
3. Add the environment variables from `.env.example` under **Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` (e.g., `https://shamimakhtar.dev`)
   - `RESEND_API_KEY`
   - `CONTACT_FROM_EMAIL`
   - `CONTACT_TO_EMAIL`
4. Deploy. Vercel automatically optimizes Next.js App Router routes, static assets, `sitemap.xml`, and `robots.txt`.

### Option 2: Deploy on Ubuntu Server with Nginx & PM2

1. **Install Node.js 20+ (or 22 LTS), Nginx, and PM2:**
   ```bash
   sudo apt update && sudo apt install -y nginx curl
   curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
   sudo apt install -y nodejs
   sudo npm install -g pm2
   ```

2. **Clone, configure, and build the app:**
   ```bash
   sudo mkdir -p /var/www/shamim-portfolio
   sudo chown -R $USER:$USER /var/www/shamim-portfolio
   cd /var/www/shamim-portfolio
   # Copy or git clone your project files here
   cp .env.example .env.local
   # Edit .env.local with production values
   npm ci
   npm run build
   ```

3. **Start the Next.js server with PM2:**
   ```bash
   pm2 start npm --name "shamim-portfolio" -- start -- -p 3000
   pm2 save
   pm2 startup
   ```

4. **Configure Nginx reverse proxy (`/etc/nginx/sites-available/shamim-portfolio`):**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com www.yourdomain.com;

       location / {
           proxy_pass http://127.0.0.1:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
           proxy_set_header X-Forwarded-Proto $scheme;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

5. **Enable the site and add HTTPS with Certbot:**
   ```bash
   sudo ln -s /etc/nginx/sites-available/shamim-portfolio /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   sudo apt install -y certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
   ```
