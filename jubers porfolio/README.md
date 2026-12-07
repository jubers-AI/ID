# ⚡ Juber Shaikh — AI & Machine Learning Engineer Portfolio

[![Hosted on GitHub Pages](https://img.shields.io/badge/Hosted-GitHub%20Pages-blue?style=flat-square&logo=github)](https://github.com/jubers-AI)
[![Vercel Ready](https://img.shields.io/badge/Vercel-Ready-black?style=flat-square&logo=vercel)](https://vercel.com)
[![Netlify Ready](https://img.shields.io/badge/Netlify-Ready-00C7B7?style=flat-square&logo=netlify)](https://netlify.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)

> A modern, high-performance, dark cyberpunk-themed portfolio showcasing production AI architectures, Computer Vision pipelines, interactive SHAP/LIME threat detection simulations, and engineering milestones.

---

## 📁 Complete Project Directory & File Structure

```text
jubers-portfolio/
│
├── index.html                  # Main landing page (Complete SPA structure)
├── 404.html                    # Custom 404 error page with neural canvas
├── Resume Juber.pdf            # Professional downloadable resume PDF (A4 formatted)
├── Resume_Juber_Shaikh.pdf     # Alternate named resume PDF
│
├── favicon.svg                 # Scalable modern vector favicon
├── site.webmanifest            # Progressive Web App (PWA) manifest
├── robots.txt                  # Search engine crawler configuration
├── sitemap.xml                 # Search engine indexing sitemap
│
├── vercel.json                 # Vercel deployment & security headers config
├── netlify.toml                # Netlify deployment & cache headers config
├── _redirects                  # Clean URLs & Netlify/Cloudflare SPA redirects
├── .nojekyll                   # GitHub Pages static asset bypass flag
│
├── package.json                # Local preview & hosting scripts
├── README.md                   # Complete documentation & hosting guide
├── generate_resume.py          # Python PDF generator utility
│
└── assets/
    ├── css/
    │   └── style.css           # Complete design system & responsive styling
    │
    ├── js/
    │   ├── app.js              # Core UI interactions, theme toggler, modals & forms
    │   ├── canvas.js           # 60fps particle constellation neural canvas animation
    │   └── demo.js             # Interactive XGBoost + SHAP feature attribution simulator
    │
    └── images/
        ├── juber-profile.jpg   # High-resolution profile photograph
        ├── favicon.svg         # SVG icon asset
        └── og-preview.svg      # Social share Open Graph banner card
```

---

## 🚀 How to Host This Project

This project is 100% static, fast, and requires zero build steps or server configurations. You can host it for free in under 2 minutes on any of the following platforms:

---

### Option 1: GitHub Pages (Recommended — Free & 1-Minute Setup)

1. **Create a GitHub Repository**:
   - Go to [github.com/new](https://github.com/new).
   - Name your repository `jubers-AI.github.io` (for custom root domain) or `portfolio`.
   - Set repository visibility to **Public**.

2. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release ready for deployment"
   git branch -M main
   git remote add origin https://github.com/jubers-AI/portfolio.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Go to your repository on GitHub.
   - Click **Settings** > **Pages** (in the left sidebar).
   - Under **Build and deployment** > **Source**, select **Deploy from a branch**.
   - Select Branch: `main`, Folder: `/ (root)`, and click **Save**.
   - Your portfolio will be live at `https://jubers-AI.github.io/portfolio/`!

---

### Option 2: Vercel (1-Click Instant Deploy)

1. Sign in to [Vercel](https://vercel.com).
2. Click **"Add New Project"** and import your GitHub repository.
3. Keep default settings:
   - **Framework Preset**: Other / None
   - **Root Directory**: `./`
4. Click **Deploy**.
5. Vercel automatically reads `vercel.json` and provides an instant live URL with free global CDN and SSL.

---

### Option 3: Netlify (Drag-and-Drop or Git Deploy)

#### Method A: Drag and Drop (No Git required)
1. Log in to [Netlify Drop](https://app.netlify.com/drop).
2. Drag and drop this entire project folder (`jubers porfolio`) into the browser.
3. Your website is instantly live!

#### Method B: Netlify with Git
1. Log in to Netlify > **Add new site** > **Import an existing project**.
2. Connect your GitHub repository.
3. Netlify automatically detects `netlify.toml` and `_redirects`.
4. Click **Deploy Site**.

---

### Option 4: Cloudflare Pages

1. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) > **Workers & Pages**.
2. Click **Create Application** > **Pages** > **Connect to Git**.
3. Select your repository.
4. Set **Build output directory** to `/` or leave blank.
5. Click **Save and Deploy**.

---

## 💻 Local Development & Testing

You can run and test the website locally using any standard tool:

### Method 1: Using npm (Node.js)
```bash
# Start a local server
npm start
# OR
npm run dev
```

### Method 2: Using Python
```bash
# In the project directory:
python -m http.server 8000
```
Open [http://localhost:8000](http://localhost:8000) in your browser.

---

## 🛠️ Tech Stack & Features

- **Frontend Core**: Semantic HTML5, Vanilla CSS3 (Custom Design System, Glassmorphism, CSS Variables, Responsive Grid & Flexbox), Modern Vanilla JavaScript (ES6+).
- **Interactive Neural Canvas**: 60fps physics particle constellation with mouse proximity forces (`canvas.js`).
- **Interactive ML Demonstration**: Real-time XGBoost threat probability and dynamic SHAP feature attribution calculator (`demo.js`).
- **Explainable AI Integration**: Project showcases for **Safe Seva (USCA)**, **ANPR Vision Engine**, and **DevCompanion**.
- **SEO & Social Optimization**: Open Graph tags, Twitter cards, meta descriptions, sitemap.xml, and robots.txt.
- **Theme Support**: Seamless Dark Mode & Light Mode persistence via `localStorage`.

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
