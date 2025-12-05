# Tharun Reddy Challabotla - Portfolio Website

A modern, responsive single-page portfolio website built with Next.js, React, and Tailwind CSS.

## Features

- 🎨 Modern, colorful design with gradient backgrounds
- 📱 Fully responsive (mobile, tablet, desktop)
- ✨ Smooth animations and transitions
- 🎯 Single-page scrolling with sticky navigation
- 📊 Data-driven content (easy to update via `data/profile.ts`)
- ♿ Accessible and semantic HTML

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
portfolio/
├── app/
│   ├── globals.css       # Global styles and Tailwind directives
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main page component
├── components/
│   ├── Navbar.tsx        # Sticky navigation bar
│   ├── Hero.tsx          # Hero section
│   ├── About.tsx         # About/Education section
│   ├── Skills.tsx        # Skills section
│   ├── Experience.tsx    # Work experience section
│   ├── Projects.tsx      # Projects section
│   ├── Publication.tsx   # Research publication section
│   ├── Leadership.tsx    # Leadership & volunteering section
│   └── Contact.tsx       # Contact section
├── data/
│   └── profile.ts        # All profile data (easy to update)
└── public/               # Static assets
```

## Customization

All content is stored in `data/profile.ts`. Simply update this file to change:
- Personal information
- Education details
- Skills
- Work experience
- Projects
- Publications
- Leadership roles

## Building for Production

```bash
npm run build
npm start
```

## Deployment

This project can be deployed on:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- Any platform that supports Next.js

## Color Palette

- **Primary**: Deep indigo/blue (`primary-600`, `primary-700`)
- **Accent**: Teal/cyan (`accent-500`, `accent-600`)
- **Highlight**: Warm amber (`highlight-500`, `highlight-600`)
- **Background**: Subtle gradient from slate to blue to indigo

## License

This project is private and proprietary.

