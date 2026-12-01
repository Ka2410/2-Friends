# MADE 2 — Two Creators, One Vision

A bilingual, multi-page portfolio for the MADE 2 creative partnership. The site presents the creators, their story, selected projects, and a contact route through a motion-led editorial interface.

**Website configured in the page metadata:** https://www.2made.com/

## What is included

- **Home:** studio introduction and creator overview.
- **Journey:** the story and milestones behind the partnership.
- **Creator profiles:** individual pages for the two collaborators.
- **Project pages:** five dedicated project presentations.
- **Contact:** a direct contact page.
- **Bilingual interface:** English and Arabic, with direction-aware layout.
- **Motion and navigation:** GSAP, ScrollTrigger, and Lenis-based interactions.

## Technology

- HTML5 for the page structure and semantic content.
- CSS3 for responsive layouts, visual effects, and animations.
- Vanilla JavaScript for language switching, navigation, and page interactions.
- GSAP 3.12.2 + ScrollTrigger for timeline-based animation.
- Lenis 1.1.13 for smooth scrolling.

The project is a static front-end website. No server-side API or database is defined in this repository.

## Project structure

```text
.
├── assets/             # Images, portraits, logos, and project media
├── css/                # Shared styles and page-specific styles
├── js/                 # Navigation, language, animation, and page logic
├── index.html          # Main landing page
├── journey.html        # Partnership story
├── contact.html        # Contact page
├── person-1.html       # Creator profile
├── person-2.html       # Creator profile
├── project-01.html     # Project detail
├── project-02.html     # Project detail
├── project-03.html     # Project detail
├── project-04.html     # Project detail
├── project-05.html     # Project detail
├── robots.txt
└── sitemap.xml
```

## Run locally

No package installation is required.

Python:

```bash
python -m http.server 8080
```

Then open http://localhost:8080.

You can also use any static HTTP server. Running through HTTP is recommended over opening the HTML files with `file://`, because browser storage and navigation behavior can vary by context.

## Deployment

Deploy the repository root to a static host. Preserve the relative paths for `assets/`, `css/`, and `js/`. If the public domain changes, update canonical/social metadata and the sitemap together.

## Ownership and attribution

MADE 2 is presented as a collaboration. The site identifies Mohamed as a content creator / visual artist and Karam Rabie as a full-stack developer / software engineer. Keep project credits aligned with each contributor's actual work and obtain permission before redistributing third-party media, fonts, or client assets.

## Maintenance checklist

- Keep the sitemap aligned with the public pages.
- Keep social preview images absolute URLs in metadata.
- Test both English and Arabic layouts after content changes.
- Verify keyboard navigation and reduced-motion behavior after animation updates.
- Do not add credentials or private client information to the repository.
