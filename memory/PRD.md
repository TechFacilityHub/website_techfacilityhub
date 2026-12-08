PRD — TF-HUB Corporate SaaS Website
Original Problem Statement
Build a premium, international-standard corporate SaaS website for Techfacility Hub Private Limited (brand: TF-HUB) — an AI-enabled Digital Facility Management Software Platform. The site must communicate: (1) TF-HUB is a complete digital facility management web application, (2) it has 14 existing modules + 6 planned, (3) it connects managers and field technicians through a mobile app. Premium blue/green identity, real corporate photography, 20-module sliding carousel, 7 industry pages, 14 module detail pages, mobile app page, working demo enquiry form, contact/footer per provided details.

Architecture
React (CRA + craco) SPA, react-router-dom v7 routes, framer-motion + lenis, Tailwind CSS, lucide-react, sonner toasts
FastAPI backend (/app/backend/server.py) with MongoDB (motor); demo_requests collection with server-side validation (email regex, 10+ digit mobile, non-blank required fields)
Endpoints: GET /api/, POST /api/demo-requests, GET /api/demo-requests (plus legacy /api/status)
No auth integration (Login page is a styled preview per user choice)
Frontend talks to backend via REACT_APP_BACKEND_URL only
User Personas
Facility head / decision-maker at a hospital, hotel, factory, office, campus, mall or FM company — evaluates the platform, books a demo
FM company owner evaluating multi-site operations
Existing customer — clicks Login
Core Requirements (delivered 2026-11-29)
Sticky glass navbar: Home | Platform | Industries | Modules | Mobile App + Login + Book a Free Demo
Kinetic hero (masked line-by-line reveal), live 3D-tilt dashboard mockup (CSS-built, labelled as design preview), gradient background
Slow editorial marquee band
20-module horizontal carousel: 14 Available (numbered cards with image, desc, 3 features, View Details) + 6 clearly marked Coming Soon; auto-slide 4.5s, pause on hover, arrows, swipe, 20 pagination dots, 3/2/1 responsive
14 module detail pages (/modules/:slug) — overview, capabilities, benefits, demo CTA
7 industry pages (/industries/:slug) with real photography, challenges, solutions, benefits, relevant modules, Book a Demo
Platform page with radial hub diagram (11 capabilities connected to central command centre)
Mobile App page: hero, 13 technician features, 7-step workflow, Manager/Housekeeping/Security phone mockups, Google Play / App Store marked Coming Soon
How TF-HUB Works (6 animated steps), 10 Key Benefits bento, Technology & Integrations (available vs planned clearly separated), About Us (vision/mission/innovation), Contact page
Book a Free Demo page + homepage demo section — full validated form (8 fields) → MongoDB
Contact details as provided (email, phone 8142821645, website, WhatsApp wa.me/918142821645); office address + LinkedIn left as editable placeholders
Footer: logo, description, company/module/industry links, Privacy Policy, Terms & Conditions, © 2026
Not Verified / Mocked
Login page is a styled non-functional preview (by user choice)
Store buttons are "Coming Soon" (no published apps yet)
Dashboard/phone mockups are illustrative design previews, not real product screenshots
Office address and LinkedIn URL are placeholders
Could not verify: live site (preview only)
Backlog
P0: Replace dashboard mockups with real product screenshots when supplied
P0: Add real office address + LinkedIn URL
P1: Wire Login to real customer auth (JWT or managed)
P1: Email notification on new demo enquiry (Resend)
P2: Admin view of demo requests
P2: Launch store buttons once apps are published