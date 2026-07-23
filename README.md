# ⚡ Sahul Hameed — Software Engineer & Freelance Portfolio

<p align="center">
  <img src="https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-6.2-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4.1-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vercel-Production_Ready-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel Ready" />
</p>

> **Architecting low-latency APIs, Redis caching engines, AI accelerators, and high-performance full-stack web applications.**

Welcome to the official source repository for **Sahul Hameed's Developer Portfolio**. This website features an editorial aesthetic, interactive live project sandboxes, verified credentials registry, instant PDF resume download, and production-ready SPA routing.

---

## 🌟 Key Features

- **🎨 Editorial Dark-Light Design:** Crafted with modern typography tokens (`Cormorant Garamond`, `Inter`, `Space Grotesk`, and `JetBrains Mono`), sleek border lines, warm off-white tones (`#F5F2EB`), and vibrant accent colors.
- **⚡ Live Interactive Sandboxes ([ProjectMockup.tsx](file:///c:/Users/bsahu/Desktop/my_portfolio/src/components/ProjectMockup.tsx)):**
  - **CacheFlow Engine:** Live simulator testing Redis cache hit vs. miss latency reduction (>90% gain).
  - **AI Business Plan Generator:** Interactive prompt playground for commercial proposal generation.
  - **Employee Attendance Console:** Real-time mock REST API interface for workforce CRUD management.
- **📜 Verified Certifications Vault:** Direct integration with [Sahul's Certifications Vault](https://sahulhustles.github.io/sahul-s-certifications/) featuring authenticated course badges and credentials.
- **📄 Instant PDF Resume Download:** Integrated direct asset binding for instant PDF resume download.
- **📍 Real-Time IST Terminal Clock:** Live Indian Standard Time clock integrated into an interactive developer CLI window.
- **👁️ IntersectionObserver Navigation:** Smooth active menu highlighting based on real-time scroll focus.
- **🔍 SEO & Schema.org JSON-LD:** Structured `Person` metadata for search engine indexing, OpenGraph card integration, and Twitter meta cards.
- **📂 Observed Message Database:** Client-side local storage message logger allowing visitors to preview sent briefs.

---

## 🛠️ Tech Stack & Dependencies

| Category | Technology | Usage / Purpose |
| :--- | :--- | :--- |
| **Frontend Core** | **React 19** (`^19.0.1`) | UI component hierarchy and reactive state management |
| **Language** | **TypeScript 5.8** (`~5.8.2`) | Strict type safety, interface definitions, and contract enforcement |
| **Bundler & Server** | **Vite 6** (`^6.2.3`) | Lightning-fast HMR dev server and optimized production bundler |
| **Styling System** | **Tailwind CSS v4** (`^4.1.14`) | High-performance atomic styling and `@theme` typography bindings |
| **Animation & Icons** | **Motion** + **Lucide React** | Fluid UI transitions, micro-interactions, and vector icon suite |
| **AI Integration** | **@google/genai** (`^2.4.0`) | Gemini API integration SDK for intelligent accelerator modules |
| **Routing & Hosting** | **Vercel** (`vercel.json`) | Single-page application rewrite routing & instant global deployment |

---

## 📁 Project Directory Structure

```
my_portfolio/
├── index.html                   # HTML entry point with Schema.org JSON-LD & OpenGraph metadata
├── vercel.json                  # Vercel SPA rewrite configuration
├── package.json                 # Node dependencies and build scripts
├── vite.config.ts               # Vite configuration and path alias aliases
├── .env.example                 # Production environment variable templates
├── src/
│   ├── main.tsx                 # React application mounting root
│   ├── App.tsx                  # Core layout container & IntersectionObserver controller
│   ├── types.ts                 # TypeScript data contracts (Project, Service, Certification, etc.)
│   ├── data.ts                  # Static portfolio dataset & personal details store
│   ├── index.css                # Global styles, font imports, and Tailwind theme tokens
│   ├── vite-env.d.ts            # Asset module declarations (images, PDFs)
│   ├── CV/
│   │   └── Resume.pdf           # Downloadable PDF resume asset
│   └── components/              # Modular UI Section Components
│       ├── Navbar.tsx           # Fixed top header, smooth navigation, & mobile drawer
│       ├── HeroSection.tsx      # Editorial landing hero, IST terminal, CTA buttons & Resume download
│       ├── AboutSection.tsx     # Biography, academic timeline, internship experience, & skill matrix
│       ├── ProjectsGallery.tsx  # Filterable project showcase & live mockup modal triggers
│       ├── ProjectMockup.tsx    # Interactive live project simulators (CacheFlow, AI Plan, Attendance)
│       ├── CertificationsSection.tsx # Dedicated certifications showcase & GitHub Pages vault link
│       ├── ServicesSection.tsx  # Freelance offerings (Web Dev, SEO Copywriting, Resume, Project Help)
│       ├── ContactForm.tsx      # Client collaboration form & local storage JSON message logger
│       └── Footer.tsx           # Signature branding footer & quick back-to-top handler
```

---

## 🚀 Getting Started Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher)
- `npm` (v9.0.0 or higher)

### Installation Steps

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/sahulhustles/my_portfolio.git
   cd my_portfolio
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables (Optional):**
   ```bash
   cp .env.example .env.local
   ```

4. **Launch Development Server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` (or `http://localhost:3001`) in your browser.

5. **Type Check & Code Verification:**
   ```bash
   npm run lint
   ```

---

## 📦 Production Build & Deployment

### Build for Production

Compile optimized static production assets into the `dist/` directory:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

### Deploying to Vercel (Recommended)

#### Option 1: Vercel Web Dashboard (Automatic GitHub Deployment)
1. Push your repository to GitHub: `git push origin main`.
2. Connect your GitHub repository to [Vercel](https://vercel.com).
3. Vercel auto-detects Vite settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

#### Option 2: Vercel CLI
Deploy directly from your terminal:
```bash
npx vercel --prod
```

---

## 📬 Contact & Connect

- **Portfolio Site:** [Sahul Hameed Portfolio](https://sahulhustles.vercel.app)
- **Email:** [b.sahulhameed1@gmail.com](mailto:b.sahulhameed1@gmail.com)
- **GitHub:** [@sahulhustles](https://github.com/sahulhustles)
- **LinkedIn:** [Sahul Hameed](https://www.linkedin.com/in/sahul-hameed-83b2a3293a)
- **Certifications Vault:** [sahul-s-certifications](https://sahulhustles.github.io/sahul-s-certifications/)

---

## 📄 License

This project is licensed under the [Apache-2.0 License](LICENSE).
