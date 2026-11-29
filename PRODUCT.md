# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: employers, recruiters and hiring managers deciding whether to interview Farhan Ahmed for a full-stack / web developer role. They arrive from a CV, LinkedIn or a job application link, often on a laptop between other candidates, and need to judge quickly: what has he built, is it real, can he design and engineer, how do I contact him or get his CV.

## Product Purpose

Personal portfolio for Farhan Ahmed, Full-Stack Developer (Next.js, PostgreSQL, Vercel) at SalwaDev Technologies, Islamabad. Success: a recruiter leaves convinced enough to download the CV or email him for an interview.

## Positioning

Design + engineering in one person: a trained graphic designer (Riphah University design internship, Photoshop/Illustrator) who also builds and ships the full stack. The work should look as good as it works, and the portfolio itself is the proof.

## Operating Context

- Visitors come from the CV (PDF/DOCX), LinkedIn and job applications.
- The CV PDF is downloadable from the site: `resume/Farhan-Ahmed-CV.pdf` (source DOCX/PDF in `C:\Users\L13\Documents\CV\`). Portfolio content must stay consistent with the CV.
- Hosted on GitHub Pages (static files only; no server, no build step required): https://codewithfarhanahmed.github.io/OpenToWork/

## Capabilities and Constraints

- Static site: `index.html` plus `images/`, `model/`, `music/`, `resume/`. Third-party scripts from CDNs are acceptable (three.js already used).
- Features the user confirmed must stay: entry/start screen with background music, three.js 3D background, design gallery, certifications & internships, unique-visitor counter.
- Requested signature behaviour: as each section scrolls into view, several labelled cursors build it in front of the visitor (outlines drawn, buttons sketched, text auto-typed, images developed), playing once on arrival in about 2–3 s.
- User asked for richer ways to present and inform (e.g. project detail, stack and stats displays).
- Must respect prefers-reduced-motion and remain fast on mobile.

## Brand Commitments

- Name: Farhan Ahmed. Title: Full-Stack Developer. Email farhan.riphah21@gmail.com, phone +92 316 5743324, LinkedIn linkedin.com/in/farhan-ahmed-39732223b, GitHub github.com/codewithfarhanahmed. The user placed no restrictions on showing these.
- Visual standing preference (user, 2026-11-29): dark and premium, at the craft level of Apple, Linear and Vercel product pages. The user rejected the truck-art direction. The live multi-cursor build stays, with more cursors and a slightly slower pace.
- AI-agent use is not highlighted (user preference for the CV); Claude Code may appear only as part of a project's tech list.

## Evidence on Hand

- Live client projects (screenshots in `images/`):
  - JSM SHIELD X, jsmshieldx.com (Pakistan): wholesale/dealer platform; dealer price levels, phone model finder, Excel bulk orders, stock history, staff roles, Urdu mode, backups. `images/jsmshieldx.jpg`
  - Chaudhary & Sons Eggs Traders, caseggstraders.com (Pakistan): ERP; business rules in PostgreSQL functions, row-level security, two-step sign-in, English/Urdu. `images/eggflow.png`
  - Fast Packages, fastpackages.com.pk (Pakistan): 3D scroll-driven tape showcase, custom-print preview, WhatsApp quotes; client since 1997, 500+ clients. `images/fastpackages-2026.jpg`
  - Shyan's Kitchen, eatshyans.com (USA, Metairie LA): Indian & Pakistani restaurant site, 110+ dishes, specials, events, online ordering. `images/shyans-kitchen.jpg`
  - ATHR, athrple.com (Palestinian-founded): premium hoodie brand store, catalogue, wishlist, cart, English/Arabic. `images/athr.jpg`
  - AccuBuild Estimate, accubuildestimate.com (UK): construction estimating company site. `images/accu.PNG`
  - LoopM Technologies, loopmtech.com (Pakistan): software company site. `images/loop.PNG`
  - SalwaDev, salwadev.com: agency where he works. `images/salwa.PNG`
- Experience: Web Developer, SalwaDev Technologies (Feb 2026–present); IT Manager, Fast Packages (Feb 2024–present, part-time); SAP B1 Intern, EcoPack Ltd (Jun–Oct 2025); Graphic Designer intern, Riphah International University (Oct 2023–Jan 2025); AI Engineer, Alpha Network (Jan 2023–Dec 2024).
- Education: BS Computer Science, Riphah (Jul 2025, CGPA 3.3); MS Computer Science, Riphah (in progress).
- Design work and certificates: images in `images/` (Savify brochure, Job Fair visuals, event posters, logos; certificates from Riphah, IEEE-ISB, Insider.pk, EcoPack).
- Photos of Farhan: `images/Hero.png` and others in `images/`.
- No testimonials, no client quotes. Do not invent them. Existing stats "8 clients / 15 projects / 30 awards" are the user's own numbers (kept; user placed no restriction).

## Product Principles

1. Proof over adjectives: every claim points at a live site, a screenshot or a job.
2. The portfolio demonstrates the design + engineering claim through its own craft.
3. A recruiter can get to the CV, the projects and the email in one move from anywhere.
4. Spectacle never blocks content: animations play once, can be skipped, and are off for reduced-motion visitors.

## Accessibility & Inclusion

Respect prefers-reduced-motion (show the finished page immediately). Text must remain readable over any background. Music never autoplays without the visitor's click.
