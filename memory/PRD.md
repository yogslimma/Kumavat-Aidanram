# Kumavat Aidanram Interiors — PRD

## Original problem
Build an interior & civil work firm website that shows work rate, client projects etc.

## Firm details (final)
- Full name: KUMAVAT AIDANRAM Interiors
- Founder: Aaidanram Kumawat
- Founded: 1995 (31 years)
- Head Office: A-1/304, Ram Sagar CHS Ltd, Mira Road East, Thane 401107
- Branch Office: Opposite Fire Station, Near R-City Mall, Ghatkopar West, Mumbai 400086
- Phone / WhatsApp: +91 98702 08351
- Email: aidanramk@gmail.com
- Turnover: FY 22-23 ₹1.5 Cr → FY 23-24 ₹1.8 Cr → FY 24-25 ₹2.0 Cr → FY 25-26 ₹3.5 Cr
- Team: 25+ skilled craftspeople
- Clients: 56 corporate & retail brands (Tagros, Jacobs, BNP Paribas, APOTEX, Nike Mumbai, GEP, SCOR, Pfizer, UTI, Godrej, TCS, HDFC, Reliance, etc.)
- Projects delivered: 25,000+
- Reply promise: 24 hours

## Architecture
- Backend: FastAPI (server.py), MongoDB `inquiries` collection, seed data for projects/rates/testimonials/clients
- Frontend: React + framer-motion + Lenis smooth scroll (custom hook) + react-fast-marquee + sonner
- Fonts: Cormorant Garamond (display) + Manrope (body/labels)
- Palette: #f3f2ee warm off-white base, #121212 dark sections, #b24c38 terracotta accent

## Sections
1. Navbar (bold KUMAVAT AIDANRAM logo, About/Work/Services/Manifesto/Contact + Discuss CTA)
2. Hero (kinetic reveal, real Tagros boardroom image, 4 stats: 25K+ / 50+ / 25+ / 31)
3. Editorial marquee
4. Tagline callout (storytellers of spaces...)
5. About (founder image + 4-paragraph story + mini stats + CTA)
6. Trusted By (56+ client logos marquee)
7. Firm Profile (Quality + Professionalism cards, 24 hrs reply promise, 4-year turnover chart)
8. Manifesto (3 numbered chapters with real project photos)
9. Projects (12 real project cards with local photos, 6 category filters)
10. Services & Rates (21 items across 5 categories with 2025 market rate ranges)
11. Testimonials (6 client voices)
12. Discuss Project (3 CTA cards: WhatsApp / Call / Email)
13. Contact (2 offices, form → POST /api/inquiries)
14. Footer
15. Floating WhatsApp + Email actions

## Backlog
- Individual case-study pages at /work/:id
- Admin dashboard to view inquiries
- Email notifications on new inquiry
- Real founder + team photography
