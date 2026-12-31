# Ting-Lun Su (蘇挺綸) — Academic Portfolio

**English** · [繁體中文](README.zh-TW.md) · [Deutsch](README.de.md)

🌐 **Live site:** <https://s9917214.github.io/TingLun-SU/> — available in English, 繁體中文 and Deutsch
[EN](https://s9917214.github.io/TingLun-SU/) · [中文](https://s9917214.github.io/TingLun-SU/zh/) · [DE](https://s9917214.github.io/TingLun-SU/de/)

Academic portfolio of Ting-Lun Su, showcasing research in AI-driven robotics, intelligent manufacturing, LLM applications and industry-academia collaboration. Built for graduate school (Master's) applications and academic exchange.

## 📖 About This Website

The site follows a research-institute design language (inspired by the Max Planck Institute) and documents the research path from undergraduate studies to today:

| | |
|---|---|
| Industry-academia projects | **6** |
| Publications | **7** (3 journal articles, 4 conference papers) |
| Granted patents | **2** |
| Awards & honors | **19** |

### 🎯 Features

- **Trilingual (EN / 中文 / DE)** — language switcher in the navigation bar; each language has its own URL and the choice is remembered
- **Research-institute design** — restrained grayscale palette, refined typography
- **Video demonstrations** — lazy-loaded YouTube embeds for five of the six projects
- **Fully responsive** — desktop, tablet and mobile (collapsible long text on phones)
- **Print-friendly** — prints as a clean portfolio document
- **SEO & accessibility** — JSON-LD structured data, `hreflang` alternates, skip link, ARIA labels, keyboard navigation

## 🔬 Research Areas

### AI-Driven Robotics & Intelligent Manufacturing
- Visual measurement inspection station with LLM & MCP integration
- Smart CNC flexible manufacturing factory (20 CNC machines, 10 robotic arms)
- Automated robotic forging spraying with ant colony + Bayesian optimization path planning

### Large Language Model Applications
- LLM + Model Context Protocol (MCP) decision support for production lines
- Generative AI navigation assistance system
- Hybrid model architecture (33.9% lower LLM cost on complex queries)

### Computer Vision & Quality Engineering
- YOLO-based CNC chip entanglement detection
- 3D vision-guided random bin picking (LIEBHERR LHRobotics.Vision)

## 📊 Website Structure

1. **Overview** — profile, research interests, academic objective, key statistics
2. **Awards & Honors** — competition awards by year (2020 – 2026)
3. **Research Projects** — 6 industry-academia projects, five with video demonstrations
4. **Publications** — 7 journal and conference papers
5. **Special Experiences** — Germany Industry 4.0 field trip, exchange in Japan, international scholar hosting
6. **Patents** — 2 granted Taiwanese patents
7. **Technical Expertise** — skills, tools and certifications
8. **Laboratory** — I.M.A.C.T laboratory and digital-twin demonstration
9. **Contact** — contact channels and research statement

## 🏆 Highlights

### Industrial Results
- **Visual inspection system** — LLM + MCP assistance, with every measurement recorded for traceability
- **Smart CNC factory** — 80% manpower reduction, in mass production since December 2024
- **Forging spraying system** — forging defects down from 725 to 35 PPM (six months, ~350,000 forgings); separately, 27% higher daily preforging output than manual spraying

### Publications
- **SCI Q2 journal** — *The International Journal of Advanced Manufacturing Technology* (IF 3.7, 2025), 2025
- **Journal of Industrial Mechatronics** (ITRI) — LLM + multi-source manufacturing data for precision machining, 2026
- **Journal of Automation Intelligence and Robotics** (TAIROA), 2024
- **Conference papers** — CSME 2026, CSMMT 2024, ILT 2023, GTEA 2023

### Awards (selection)
- **MECA Cup Global Finals 2026** (Mitsubishi Electric, Japan) — Judge's Special Award
- **2nd Mitsubishi Electric Smart Automation Innovation Practice Competition** — First Place (2026)
- **13th Intelligent Automation Equipment Invention Awards** — First Place (2024)
- **TSPE Precision Engineering Award** — Third Place (2024), Honorable Mention (2025)

### Intellectual Property
- **Invention patent** TW I-891383 — Mushroom Stem Cutting Machine (granted July 2025)
- **Utility model patent** TW M-659734 — Mushroom Stem Cutting Machine (granted August 2024)
- Commercialized and adopted by three local buyers

## 🌐 International Experience

- **Germany Industry 4.0 Adventure** (October 2026, 17 days) — Youth Overseas Dream Fund delegation; Fraunhofer IPA, TRUMPF, Motek / EFX 2026, de:hub Stuttgart, Startup Autobahn
- **Suwa University of Science, Japan** — Sakura Science Program exchange
- **International scholar hosting** — Prof. Petr Sittner (Czech Republic), Prof. Hoang An Quoc (Vietnam)

## 🛠 Technical Expertise

- **AI / ML** — YOLO, computer vision, LLM integration, MCP
- **Optimization** — ant colony, Bayesian optimization, genetic algorithms, path planning
- **Industrial automation** — CNC, PLC, robotic arms, factory automation, IoT / AIoT
- **Programming** — Python, C# / C++, Matlab, PLC programming
- **Design & simulation** — SolidWorks, mold design, plastic injection analysis
- **Certifications** — AI Application Planner (iPAS), Photovoltaic Installation Class B, Industrial Wiring Class C, Commercial Wiring Class C, TOEIC 660
- **Languages** — Chinese (native), English (intermediate, TOEIC 660), German (A1, learning)

## 🌍 Languages / Translations

The page is written once in English; the Chinese and German pages are generated from it.

| File | Purpose |
|---|---|
| `index.html` | All content, in English (source of truth) |
| `i18n.js` | Translation engine and language links |
| `locales/zh.js` | 繁體中文 dictionary |
| `locales/de.js` | Deutsch dictionary |
| `zh/index.html`, `de/index.html` | Generated pages — do not edit by hand |
| `tools/build-i18n.js` | Generates the two pages |

After editing `index.html` or a dictionary, regenerate and commit the pages:

```bash
npm --prefix tools install     # first time only
npm --prefix tools run build   # writes zh/ and de/
```

- **How a language is chosen:** the URL (`/`, `/zh/`, `/de/`). On `/`, `?lang=` or the visitor's last choice redirects to the matching page.
- **Dictionaries are keyed by the English text** of an element. A translation may contain inline HTML (`<strong>`, `<em>`, `<a>`).
- **Editing English text:** if you change a sentence in `index.html`, update the same key in `locales/zh.js` and `locales/de.js`. Until you do, that sentence simply stays in English in the other languages — nothing breaks.
- **Not translated on purpose:** elements with `translate="no"` (paper titles, author lists, venues, name) so citations stay exact.
- **Text created by JavaScript** uses `I18N.t('English text')` and re-renders on the `i18nchange` event.

## 💻 Technical Implementation

- **Frontend** — HTML5, CSS3, vanilla JavaScript (ES6+), no dependencies
- **Patterns** — BEM-like CSS naming, CSS custom properties, Intersection Observer animations
- **Deployment** — GitHub Pages; only the zh/de pages are generated (see above)

```bash
# Run locally
python -m http.server 8000
# then open http://localhost:8000  (or http://localhost:8000/de/)
```

## 📞 Contact

- **Email** — s9917214@gmail.com
- **ORCID** — [0009-0008-8028-896X](https://orcid.org/0009-0008-8028-896X)
- **LinkedIn** — [tinglun-su](https://www.linkedin.com/in/tinglun-su)
- **Location** — Taichung, Taiwan
- **Institution** — National Chin-Yi University of Technology

## © Copyright

Copyright © 2026 Ting-Lun Su. **All rights reserved.**

All content in this repository (code, text, images, documents, and design) may not be copied, modified, or redistributed without prior written permission. See [LICENSE](LICENSE) for details.

---

> "Bridging AI innovation with industrial reality through intelligent automation and collaborative research."

**Last updated** — December 2026
