# Subham Kundu - Software Engineer Portfolio

A modern, production-grade personal portfolio built with React.js, Webpack, Material UI (MUI), and Framer Motion. Engineered for deployment on Cloudflare Pages and GitHub.

---

## Technical Stack

- **Frontend Core**: React 18, JSX, JavaScript (ES6+)
- **Build System**: Webpack 5, Babel
- **UI Framework & Styling**: Material UI (MUI v5), Emotion CSS-in-JS, Custom CSS
- **Routing**: React Router DOM v6
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **SEO & Metadata**: React Helmet Async

---

## Key Highlights

- **Dual Theme Engine**: Complete dark and light mode with automatic system detection and persistent user preferences in `localStorage`.
- **In-Depth Case Studies**: Dedicated routes (`/projects/:id`) for CareBridge, Mealno, and EEG Research featuring architecture breakdowns, request lifecycles, and screenshot lightbox modals.
- **Centralized Data Model**: All portfolio content (projects, skills, career history, academic records, links) is managed in `src/data/` for rapid maintenance without modifying UI logic.
- **Static Cloudflare Compatibility**: Configured with `public/_redirects` (`/* /index.html 200`) and hash-based asset output for Cloudflare Pages static hosting.

---

## Project Structure

```
Portpolio2.0/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── _redirects
│   ├── resume.pdf
│   └── index.html
├── src/
│   ├── components/      # UI elements (Navbar, Footer, ThemeToggle, Lightbox, etc.)
│   ├── data/            # Centralized configurations (personal, skills, projects, etc.)
│   ├── hooks/           # Custom hooks (useTheme, useScrollProgress, useActiveSection)
│   ├── layouts/         # Layout wrapper with progress bar
│   ├── pages/           # Home, ProjectDetails, NotFound
│   ├── sections/        # Hero, About, Skills, Experience, Projects, Research, etc.
│   ├── styles/          # Variables, animations, responsive design, global reset
│   ├── theme/           # MUI Dark & Light themes, ThemeProvider context
│   ├── utils/           # Helper functions & constants
│   ├── App.jsx          # Route definitions & providers
│   └── index.jsx        # Mount entry
├── webpack.config.js    # Custom Webpack configuration
├── .babelrc             # Babel presets
├── package.json
└── README.md
```

---

## Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### 3. Production Build
```bash
npm run build
```
Generates optimized static assets into the `dist/` directory.

---

## Cloudflare Pages Deployment

1. Connect your GitHub repository to Cloudflare Pages.
2. In the deployment configuration, set:
   - **Framework preset**: `None`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Production branch**: `main`
3. Deploy! Static asset routing and SPA fallbacks are handled via `dist/_redirects`.
