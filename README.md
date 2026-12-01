# Abishek Pranav — Portfolio

A responsive personal portfolio built with React and Vite. It presents Abishek Pranav's profile, skills, projects, experience, achievements, certifications, and contact information.

## Features

- Responsive portfolio sections for profile, projects, services, resume, achievements, certifications, and contact
- Project category filters and project details
- Light and dark themes with saved theme preference
- Responsive navigation and interactive achievement carousel
- Contact form with email delivery and a `mailto:` fallback
- Downloadable resume and profile images served from `public/`

## Tech stack

- React 18
- Vite 6
- Tailwind CSS 3
- Lucide React and Bootstrap Icons

## Getting started

### Requirements

- Node.js (LTS recommended)
- npm

### Install and run

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```text
public/                 Static assets, including resume and profile images
src/
  data/portfolioData.js Portfolio profile, projects, and related content
  App.jsx               Portfolio UI and interactions
  index.css             Global styles
  main.jsx              React entry point
```

## Build and deployment

Run `npm run build` to generate the static site in `dist/`. Deploy the contents of that directory to any static hosting provider that supports single-page Vite applications. For a local production preview, run `npm run preview` after building.

## Contact

- Email: [abishekpranav2004@gmail.com](mailto:abishekpranav2004@gmail.com)
- GitHub: [Abishekpranav-Arumugam](https://github.com/Abishekpranav-Arumugam)
- LinkedIn: [Abishek Pranav S A](https://www.linkedin.com/in/abishek-pranav-s-a-110698242/)
