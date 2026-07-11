# Kumavat Aidanram — Product Requirements

## Original problem statement
"Make an interior and civil work website that show work rate client projects etc"
Company: Kumavat Aidanram (Interior & Civil work studio, Rajasthan, India).
Directive: Awwwards-level design (masked hero reveal, editorial marquee, manifesto chapters, framer-motion, lenis smooth scroll).

## Architecture
- Backend: FastAPI (server.py) with routes under /api — seed data for projects/rates/testimonials; MongoDB collection `inquiries` for contact form.
- Frontend: React (CRA) with framer-motion + lenis (custom hook) + react-fast-marquee + sonner toasts. Tailwind CSS. Custom fonts: Cormorant Garamond + Manrope.

## Implemented (2026-12)
- Kinetic hero with masked line reveal + parallax image + stats strip
- Editorial slow marquee (react-fast-marquee)
- Three numbered manifesto chapters (01/02/03) with scroll reveals
- Asymmetric Bento projects grid (6 cards, category filter: All/Residential/Commercial/Renovation/Civil, cursor "View Project" label)
- Dark #121212 services rate card (8 items, Interior/Civil filter)
- Testimonials carousel (3 clients, prev/next)
- Contact form → POST /api/inquiries → sonner success/error toasts
- Footer with mega serif logotype
- Custom lenis smooth scroll hook (avoids React 19 hook mismatch with @studio-freight/react-lenis)
- Numbers reflect "25K+ projects since 1995" per user

## Backlog / Next steps
- P1: Individual project detail pages (route `/work/:id`) with case-study photography
- P1: Admin dashboard to CRUD projects & view inquiries
- P2: Contact-form email notifications via Resend/SendGrid
- P2: SEO metadata, sitemap, OG images
- P2: Real project photography from studio
