# Alex Johnson · Portfolio Website

A modern, animated portfolio site for a hybrid product designer and frontend engineer. Built with Vite, React, TypeScript, and Tailwind CSS for fast iteration and polished visuals.

## ✨ Features

- Hero headline with call-to-action buttons and motion-enhanced introduction
- Case study and experience sections driven by structured data
- Responsive navigation with mobile menu and accessible focus states
- Framer Motion scroll reveals and glowing gradients for modern depth
- Tailwind-powered design system with custom color palette and typography

## 🚀 Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### Deploying to static hosts

The Vite configuration sets `base: "./"` so the compiled assets use relative URLs. This allows the generated files in `dist` to
work when served from a subdirectory, an object storage bucket, or any CDN that does not live at the domain root. Upload the
contents of `dist` to your hosting provider and ensure the `index.html` file is served for the desired path.

## 🛠️ Tech Stack

- [Vite](https://vitejs.dev/) for lightning-fast development
- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) for type-safe UI architecture
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [Framer Motion](https://www.framer.com/motion/) for expressive animations
- [Heroicons](https://heroicons.com/) for clean iconography
