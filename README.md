# Sahul Hameed — Developer Portfolio & Systems Engineering Showcase

> **High-Performance APIs, Redis Caching Middleware, AI Accelerators & Full-Stack Applications.**

A production-grade, responsive developer portfolio and live interactive sandbox built with **React 19**, **Vite 6**, **TypeScript**, **Tailwind CSS v4**, and **Motion**.

---

## ⚡ Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Motion, Lucide Icons
- **Bundler:** Vite 6
- **Architecture:** Modular component architecture with IntersectionObserver active section tracking, custom typography tokens (*Inter*, *Cormorant Garamond*, *Space Grotesk*, *JetBrains Mono*), and responsive layout system.
- **SEO & Observability:** Integrated Schema.org `Person` JSON-LD data, Open Graph tags, and client-side message logging database.

---

## 🛠️ Getting Started Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` or `pnpm` / `yarn`

### Setup Steps
1. **Clone the repository:**
   ```bash
   git clone https://github.com/sahulhustles/my_portfolio.git
   cd my_portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables (Optional):**
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

4. **Run the local dev server:**
   ```bash
   npm run dev
   ```
   The application will start at `http://localhost:3000`.

---

## 📦 Production Build & Deployment

To generate a static production build:

```bash
npm run build
```

This compiles optimized assets to the `dist/` directory, ready to deploy to platforms such as **Vercel**, **Netlify**, or **Cloudflare Pages**.

### Deploying to Vercel
```bash
npx vercel
```

### Previewing the Production Build
```bash
npm run preview
```

---

## 📄 License

Licensed under the Apache-2.0 License.

