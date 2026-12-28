# Akash Jadhav — Personal Portfolio

A modern, responsive portfolio website built with React (Vite) + Tailwind CSS + Framer Motion.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-FF0050?logo=framer&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)

## ✨ Features

- 🎨 **Clean, modern design** — warm accent color palette, glassmorphism, generous whitespace
- 🌗 **Dark mode toggle** — with system preference detection & localStorage persistence
- 📱 **Fully responsive** — mobile-first design with hamburger menu
- 🎬 **Smooth animations** — Framer Motion entrance/scroll animations, typewriter effect
- 📄 **Embedded PDF viewer** — for resume section with download button
- 📬 **Contact form** — Formspree integration with mailto fallback
- 🔍 **SEO optimized** — meta tags, Open Graph, Twitter Cards

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) v18+ installed
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/akash6025/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── vite.svg                    # Favicon
│   └── Akash_Jadhav_Resume.pdf     # ← Place your resume PDF here
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Navigation bar with dark mode toggle
│   │   ├── Hero.jsx                # Hero section with typewriter animation
│   │   ├── About.jsx               # About me section
│   │   ├── Skills.jsx              # Skills grid by category
│   │   ├── Projects.jsx            # Project cards with featured highlights
│   │   ├── Resume.jsx              # Embedded PDF viewer
│   │   ├── Contact.jsx             # Contact form + social links
│   │   └── Footer.jsx              # Footer with social icons
│   ├── data/
│   │   └── projects.js             # ← All portfolio data (easy to edit!)
│   ├── App.jsx                     # Main app with dark mode state
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Global styles + Tailwind directives
├── index.html                      # HTML template with SEO meta tags
├── tailwind.config.js              # Tailwind configuration
├── postcss.config.js               # PostCSS configuration
├── vite.config.js                  # Vite configuration
└── package.json
```

## ✏️ How to Customize

### Update Your Info

Edit `src/data/projects.js` — all your personal data, skills, and projects are centralized here:

- `personalInfo` — name, roles, tagline, social links, resume URL
- `aboutText` — bio paragraphs and current focus areas
- `skillCategories` — grouped skills with icons
- `projects` — project cards with descriptions, tech stacks, and links

### Add Your Resume

Place your resume PDF in the `public/` folder as `Akash_Jadhav_Resume.pdf` (or update the filename in `personalInfo.resumeUrl`).

### Set Up Contact Form

1. Create a free account at [Formspree](https://formspree.io/)
2. Create a new form and copy your form ID
3. Replace `YOUR_FORM_ID` in `src/components/Contact.jsx` with your actual form ID

### Change Accent Color

Edit the `accent` color palette in `tailwind.config.js`. The current palette is a warm orange-red. Use [Tailwind Color Generator](https://uicolors.app/create) to generate a new palette.

## 🌐 Deploy to Vercel

### Option 1: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Option 2: Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Vercel auto-detects Vite — just click **Deploy**

### Option 3: Build Locally

```bash
# Build for production
npm run build

# Preview the build
npm run preview
```

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 5 | Build tool & dev server |
| Tailwind CSS 3 | Utility-first styling |
| Framer Motion | Animations & transitions |
| React Icons | Icon library |

## 📝 License

MIT License — feel free to use this as a template for your own portfolio!

---

**Built with ❤️ by Akash Jadhav**
