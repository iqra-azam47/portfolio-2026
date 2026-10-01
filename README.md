# Iqra Azam — Personal Portfolio & Systems Showcase ⚡

A distinctive, production-ready portfolio website for **Iqra Azam**, final-year BS Computer Science undergraduate at the **University of the Punjab (Gujranwala Campus)**.

Engineered with a **Dark Futuristic × Premium Minimal × Subtle Micro-interactions** aesthetic, designed for technical recruiters, research supervisors, and graduate school admissions reviewers.

---

## 🌟 Core Highlights & Architectural Principles

- **Identity**: CS Undergraduate bridging Applied Machine Learning, Defensive Cybersecurity, and Resilient Backend Engineering.
- **Visual Language**: Deep near-black background (`#08090e`), subtle atmospheric radial glows, cyber-grid texture, electric violet (`#a855f7`) and icy cyan (`#06b6d4`) accents, rounded glass panels, and typography combining `Space Grotesk`, `Plus Jakarta Sans`, and `JetBrains Mono`.
- **Memorable Interactive Hero**: Features a custom, lightweight vector SVG animated girl character with idle breathing, blinking, pupil cursor-tracking, pulsing cyber-earpiece, floating holographic nodes, and playful micro-dialogue on interaction.
- **Truthful & Evidence-Based**: Zero invented statistics, metrics, or research publications. Every technology badge is directly mapped to working repository code.
- **Production-Ready Full-Stack Setup**: Built with React 19 + TypeScript + Vite, served by a security-hardened Express.js backend with Helmet Content Security Policy, rate limiting, and defensive contact form validation.

---

## 🗂️ Curated Project Catalog

All project descriptions and architectural claims are grounded directly in Iqra Azam's public GitHub repositories:

| Project | Role | Core Technologies | Live Demo | Repository | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **AI Autonomous SOC** *(Flagship)* | Solo | FastAPI 0.115, Python 3.11, Scikit-Learn (Random Forest & Isolation Forest), PostgreSQL (Neon) / SQLite, React 19, TypeScript, Docker | [Live Console](https://ai-autonomous-soc-frontend.onrender.com/) | [GitHub](https://github.com/iqra-azam47/AI-Autonomous-SOC) | `Deployed` |
| **Foodie Friend** | Solo | Python 3.11, Flask, Google Gemini Function Calling, Server-side State Engine, Gunicorn | [Live Bot](https://foodie-friend-bot.onrender.com/) | [GitHub](https://github.com/iqra-azam47/foodie-friend-bot) | `Deployed` |
| **MedVision AI** | Solo | Python 3.10+, Flask, Google Gemini Multimodal Vision API, pypdfium2, Pillow, RTL Urdu | [Live App](https://medvision-ai-9ni3.onrender.com/) | [GitHub](https://github.com/iqra-azam47/MedVision-AI) | `Deployed` |
| **BloodNetwork API** | Solo | ASP.NET Core 8 Web API, C# 12, EF Core Npgsql, Neon PostgreSQL, Next.js 14, JWT, Gemini | [Live Grid](https://bloodnetwork-frontend-5c8w.onrender.com/) | [GitHub](https://github.com/iqra-azam47/BloodNetwork-API) | `Deployed` |
| **Ecommerce ShieldOps** | Solo | ASP.NET Core MVC, C#, EF Core, SQLite, ASP.NET Core Identity (RBAC), Docker | [Live Store](https://ecommerce-shieldops.onrender.com/) | [GitHub](https://github.com/iqra-azam47/Ecommerce_ShieldOps) | `Deployed` |
| **Order & Inventory WebAPI** | Solo | ASP.NET Core Web API, C#, EF Core, N-Tier Clean Architecture, Generic Repo & Unit of Work | *(Not Deployed)* | [GitHub](https://github.com/iqra-azam47/Order-Inventory-Management-System-WebAPI) | `Code Only` |
| **Plate to Perk** | Team *(Amal)* | AI Image Analysis, Behavioral Incentive Design, Social Impact Platform | [Live App](https://plate-to-perk.lovable.app/) | [GitHub Profile](https://github.com/iqra-azam47) | `Deployed` |

---

## 🔒 Security Architecture & Defensive Controls

The portfolio itself adheres to strict defensive software standards:

1. **Zero Hardcoded Secrets**: No API keys, passwords, or SMTP tokens are included in source control. The `.gitignore` file enforces exclusion of `.env` files.
2. **HTTP Security Headers via Helmet**:
   - `Content-Security-Policy`: Restricts script and object execution to trusted origins (`'self'`).
   - `X-Frame-Options: DENY`: Prevents clickjacking.
   - `X-Content-Type-Options: nosniff`: Prevents MIME-type sniffing.
   - `Referrer-Policy: strict-origin-when-cross-origin`.
3. **CORS Restrictions**: Configurable via `ALLOWED_ORIGIN` environment variable, defaulting to secure same-origin delivery.
4. **Anti-Spam & DoS Mitigations**:
   - Payload limit of `50kb` to prevent memory exhaustion.
   - `express-rate-limit`: Contact endpoint restricted to 5 submissions per 15 minutes per IP.
   - Anti-spam honeypot input field (`_honey`) that catches automated bots without alerting them.
   - Fixed destination address (`iqra05.azam@gmail.com`): Users cannot specify arbitrary destination recipients.
5. **Production Error Masking**: Stack traces, environment paths, and server internals are completely stripped from client responses.

---

## ⚡ Performance & Accessibility (a11y)

- **Lighthouse Optimized**: Fast first contentful paint utilizing code splitting and Vite production asset minification.
- **Prefers Reduced Motion**: All continuous CSS keyframe animations automatically disable when the user's OS specifies `prefers-reduced-motion: reduce`.
- **Keyboard Navigation**:
  - Semantic `<header>`, `<nav>`, `<main>`, `<article>`, and `<footer>` landmarks.
  - Skip-to-content accessibility link (`#about`) for screen readers and keyboard users.
  - Interactive modal dialogs with `role="dialog"`, `aria-modal="true"`, focus management, and `Escape` key dismissal.
  - Visible high-contrast focus rings (`:focus-visible`).

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React
- **Backend**: Node.js, Express.js (v5), Helmet, CORS, Express-Rate-Limit, Nodemailer
- **Fonts**: Space Grotesk, Plus Jakarta Sans, JetBrains Mono
- **Deployment**: Render Cloud Platform (`render.yaml` blueprint included)

---

## 🚀 Local Development Setup

### Prerequisites
- **Node.js**: v20+ or v22+
- **npm**: v10+

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment (Optional)
```bash
cp .env.example .env
```
*(If SMTP credentials are not configured, `/api/contact` returns HTTP 503 Service Unavailable directing the user to email Iqra directly at `iqra05.azam@gmail.com`, preventing false confirmation of delivery).*

### 3. Run Development Server
```bash
npm run dev
```
The Vite development server will start at `http://localhost:5173`.

### 4. Build & Run Production Server Locally
```bash
# Compile TypeScript and build client bundle into dist/
npm run build

# Start secure production Express server
npm start
```
The server will start at `http://localhost:5000`.

---

## ☁️ Deployment to Render

The repository is pre-configured for automated, zero-touch deployment on **Render**:

1. Push this repository to GitHub.
2. In the [Render Dashboard](https://dashboard.render.com/), click **New +** → **Blueprint** (or **Web Service**).
3. Connect your repository. Render will automatically detect `render.yaml`.
4. Render execution commands:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Health Check Path**: `/api/health`
5. *(Optional)* Add your email sending credentials (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`) under Render's **Environment** tab to receive live email alerts.

---

## 👤 Author

**Iqra Azam**  
BS Computer Science (2023 – 2027)  
University of the Punjab, Gujranwala Campus (PUGC)  
- **Email**: [iqra05.azam@gmail.com](mailto:iqra05.azam@gmail.com)  
- **GitHub**: [@iqra-azam47](https://github.com/iqra-azam47)  
- **LinkedIn**: [iqraazam47](https://www.linkedin.com/in/iqraazam47/)
