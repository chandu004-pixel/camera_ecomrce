

AURA — Premium Camera & Photographic E-commerce

Aura is a high-fidelity, interactive e-commerce platform tailored specifically for premium cameras, lenses, and optical gear. Designed with a sleek, industrial aesthetic, the platform leverages state-of-the-art 3D transitions, scroll-linked animations, and a robust global state to provide a seamless journey from visual discovery to checkout.

🌌 Core Concept: "The Visionary"
Aura is built around the identity of optical precision, mechanical craftsmanship, and the art of capturing light. The design mirrors high-end camera engineering, utilizing minimalist typography, structured grid layouts, and expansive negative space to frame cinematic showcases of photographic equipment.

🚀 Key Features
1. The Homepage Experience
The landing page is engineered for both high-end storytelling and conversion, featuring a highly structured flow:

Mega Menu Navigation: An intuitive, overarching navigation bar featuring smooth hover-triggered dropdowns, allowing users to seamlessly browse camera bodies, lenses, and accessories.

Cinematic Hero Banner: A commanding single-screen hero section featuring a bold header, an evocative tagline, and a magnetic Call-to-Action (CTA) button to drive immediate user engagement.

Curated Product Categories: A visually distinct section highlighting 3 core categories (e.g., Mirrorless, Cinema, Optics) to guide the shopping journey.

Featured Gear Grid: A dedicated showcase displaying 4 flagship products, complete with hover details and quick-add functionality.

Promo Banner: A strategic, high-visibility promotional strip for seasonal offers, pre-orders, or exclusive releases.

Editorial SEO Section: A dedicated narrative block designed for search optimization. It features a bold header, a designated space for 175 words of rich copy detailing Aura's commitment to photography, and an accompanying high-resolution image space.

Comprehensive Footer: A structured footer housing essential site links, customer support portals, social media integrations, and a newsletter subscription module.

2. 3D Rubik's Cube Gallery
Interactive 3D Exploration: Replacing traditional carousels, Aura features a custom Three.js Rubik's Cube Gallery. Each face of the dynamic cube acts as a portal to different camera angles, product categories, or curated galleries.

Gestural Control: Users can click and drag to rotate the cube, unlocking an engaging, tactile way to explore premium camera aesthetics and mechanical details.

3. Advanced E-commerce Logic
Global State Management: Powered by React Context API, managing real-time authentication, shopping cart persistence, and dynamic subtotal calculations for high-ticket items.

Quick View Modal System: Immersive, backdrop-blurred product deep-dives providing technical specifications (sensor size, mount type, megapixel count) and high-resolution focus imagery without leaving the current view.

Dedicated Cart Experience: A sophisticated /cart page featuring a detailed "Bill Recap" system with shipping simulations, tax calculations, and secure checkout routing.

🛠 Tech Stack
Frontend
Framework: Next.js 15 (App Router)

Language: TypeScript

Styling: Tailwind CSS (Vanilla CSS foundations)

Animations:

Framer Motion (UI Interactions, Mega Menu & Transitions)

GSAP (ScrollTrigger & Complex timeline orchestrations)

3D Engine: Three.js (Custom Rubik's Cube Gallery)

State: React Context API

Backend
Framework: Node.js / Express

Port: 5001 (API Health & Product Services)

📦 Getting Started
Prerequisites
Node.js (Latest LTS)

NPM or PNPM

Installation
Clone the repository

Bash
git clone <repository-url>
cd aura-ecommerce
Setup Frontend

Bash
cd frontend
npm install
npm run dev
Setup Backend

Bash
cd ../backend
npm install
npm run dev
Ports
Frontend: http://localhost:3000

Backend API: http://localhost:5001

🎨 Design Philosophy
Aura adheres to the "Industrial Luxury" aesthetic:

Typography: Precision Sans-serifs for technical specifications and navigation, paired with authoritative Serif headers for editorial impact.

Color Palette: Pristine White (#FFFFFF), Deep Zinc (#09090b), Matte Black, and subtle metallic or glassmorphic blurs to mimic camera lenses.

Interactions: Magnetic buttons, mechanical-feeling spring physics, and high-contrast micro-animations.
