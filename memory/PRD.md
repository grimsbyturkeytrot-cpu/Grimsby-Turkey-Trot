# PRD — Grimsby On The Lake Turkey Trot

## Original Problem Statement
Responsive website for The Grimsby On The Lake Turkey Trot, a family-friendly charity run supporting Inclusion West Niagara. Modern, fun, autumn-inspired look. Pages: Home (hero, highlights, charity spotlight, register/donate CTAs, countdown), About, Race Day Schedule (7:30 bib pickup, 8:45 Kids 1km Dash, 9:00 5km Run/Walk, 10:30 Awards), Location (Casablanca Beach, 565 N Service Rd, Grimsby, ON), Registration, Donate, Sponsors, Volunteer Sign-up, FAQ, Contact, Photo Gallery, Race Results, Race Map (embedded course video + interactive map). SEO-friendly.

## User Choices
- Registration/Donations: link out to external site (URLs to be provided; placeholders in place).
- Contact + Volunteer: save to DB + email organizer (Emergent-managed Resend).
- Race Map: placeholder course video + Google Maps embed.
- Branding: fresh autumn theme (no assets provided).
- Event date: October 10, 2026.

## Architecture
- Frontend: React 19 + React Router 7, Tailwind, framer-motion, lenis smooth scroll, react-fast-marquee, sonner toasts. Design tokens in tailwind.config + index.css.
- Backend: FastAPI + MongoDB (motor). Routes under /api. Email via Emergent Resend proxy.
- SEO: per-page <Seo> component (title/meta/canonical/OG) + JSON-LD SportsEvent in index.html.

## Implemented (2026-06 / this session)
- 12 pages: Home, About, Schedule, RaceMap, Registration, Donate, Sponsors, Volunteer, Gallery, Results, FAQ, Contact.
- Kinetic hero (masked line reveal, parallax image), live countdown to Oct 10 2026, editorial marquee, tetris highlights grid, charity spotlight, schedule preview.
- Timeline schedule, numbered manifesto About, masonry gallery, filterable results table, FAQ accordion.
- Race Map: HTML5 course video (placeholder) + Google Maps embed of Casablanca Beach + directions.
- Backend: POST /api/volunteers, POST /api/contact — persist to MongoDB + send email notification to OWNER_EMAIL. Verified via curl.
- Glassmorphic responsive navbar (light-on-hero / solid elsewhere), footer, mobile menu.

## MOCKED / Needs real values
- OWNER_EMAIL = delivered@resend.dev (Resend test inbox) — set organizer's real email to receive submissions.
- Registration/Donate external URLs are placeholders (runsignup.com / canadahelps.org).
- Sponsor logos & race results are sample/illustrative content.
- Course video is a generic placeholder clip (poster = autumn course image).

## Backlog
- P1: Wire real registration/donation provider URLs; real organizer email.
- P1: Replace sample sponsors/results/gallery with real assets.
- P2: Admin view for volunteer/contact submissions.
- P2: Real course flythrough video.
