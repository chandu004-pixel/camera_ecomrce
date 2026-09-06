# PIXEL | Precision Crafted Optics

PIXEL is a high-fidelity, premium e-commerce platform dedicated to high-end cameras, lenses, film, and optical equipment. The project features a cinematic, scroll-driven user interface designed to provide an immersive and luxurious shopping experience.

## Features
- **Cinematic UI**: Smooth scroll animations, 3D mosaic transitions, and dynamic Spotlight product cards powered by Framer Motion.
- **Premium Aesthetics**: Minimalist, high-contrast design system optimized for showcasing optical equipment.
- **Global State Management**: Integrated cart and state handling using Zustand.
- **Responsive Architecture**: Fully responsive layouts optimized for all devices.

## Tech Stack
- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion & GSAP
- **State Management**: Zustand
- **Language**: TypeScript

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Directory Structure
- `src/app`: Next.js App Router pages and layouts.
- `src/components`: Reusable UI components (Hero, Navbar, CameraSection, ProductBook, etc.).
- `src/context`: Zustand store for global state management (Cart, etc.).
- `public`: Static assets, including camera and lens images.
