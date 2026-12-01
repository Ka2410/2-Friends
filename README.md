<p align="center">
  <img src="docs/readme-banner.svg" width="100%" alt="MADE 2 creative partnership banner" />
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Playfair+Display&weight=600&size=18&duration=2600&pause=900&color=B58CFF&center=true&vCenter=true&width=760&lines=Two+creators.+One+vision.;A+bilingual+creative+studio+portfolio.;Storytelling+meets+digital+craft." alt="Animated MADE 2 tagline" />
</p>

<p align="center">
  <a href="https://www.2made.com/"><img src="https://img.shields.io/badge/Website-MADE%202-B58CFF?style=for-the-badge&logo=googlechrome&logoColor=white" alt="MADE 2 website" /></a>
  <a href="https://github.com/Ka2410/2-Friends/actions"><img src="https://img.shields.io/badge/Quality-Automated-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" alt="Quality checks" /></a>
</p>

<p align="center">
  <img src="assets/hero.jpg" width="100%" alt="MADE 2 hero visual" />
</p>

## ✦ The Idea

**MADE 2** is a bilingual, multi-page portfolio for a creative partnership. The experience introduces the creators, tells the story behind the collaboration, and connects visitors to selected work through an editorial, motion-led visual language.

## 🧩 Explore the Experience

| Page | Purpose |
|---|---|
| Home | Studio introduction and creator overview |
| Journey | The partnership story and milestones |
| Creator profiles | Individual creative identities and roles |
| Project pages | Five dedicated project presentations |
| Contact | Direct contact path |

<details>
  <summary><strong>Meet the two sides of the collaboration</strong></summary>
  <p align="center">
    <img src="assets/creator-01.jpg" width="42%" alt="Creator one portrait" />
    <img src="assets/creator-02.jpg" width="42%" alt="Creator two portrait" />
  </p>
  The site identifies Mohamed as a content creator / visual artist and Karam Rabie as a full-stack developer / software engineer. Project credits should always reflect the real contribution of each collaborator.
</details>

## 🛠️ Built With

<p align="center">
  <img src="https://skillicons.dev/icons?i=html,css,js,gsap&perline=8" alt="HTML, CSS, JavaScript, and GSAP" />
</p>

- HTML5 and CSS3 for the page structure and visual system.
- Vanilla JavaScript for navigation, language switching, and page interactions.
- GSAP 3.12.2 with ScrollTrigger for animation timelines.
- Lenis 1.1.13 for smooth scrolling.

The project is a static front-end website. No server-side API or database is defined in this repository.

## 🔀 How the Site Is Organized

```mermaid
flowchart LR
    A[Visitor] --> B[Home]
    B --> C[Journey]
    B --> D[Creator Profiles]
    B --> E[Project Pages]
    B --> F[Contact]
    G[Language State] --> B
    H[GSAP + Lenis] --> B
```

## ▶️ Run Locally

No package installation is required.

```bash
python -m http.server 8080
```

Open http://localhost:8080. Running through HTTP is recommended over opening files using `file://`.

## 🗂️ Project Structure

```text
.
├── assets/       # Portraits, logos, hero imagery, and project media
├── css/          # Shared styles and page-specific styles
├── js/           # Language, navigation, and animation logic
├── index.html    # Main page
├── journey.html
├── contact.html
├── person-1.html
├── person-2.html
└── project-01.html ... project-05.html
```

## 🧪 Quality & Maintenance

- Keep the English and Arabic layouts aligned after content changes.
- Keep the sitemap and social metadata synchronized with the public domain.
- Verify keyboard navigation and reduced-motion behavior after animation updates.
- Obtain permission before redistributing third-party fonts, music, footage, or client assets.

<p align="center"><sub>Two perspectives. One shared direction.</sub></p>
