# Journey Photographs Upload Guide

Place your real photographs inside this folder (`public/images/journey/`) using the **exact filenames** below. Once enabled in `data/journeyData.ts`, the **My Journey** timeline and lightbox render them automatically using Next.js `<Image>` optimization — **no changes to `components/sections/JourneySection.tsx` are required.**

---

## 1. Active Real Images

| Milestone | File | Source / Attribution |
| --- | --- | --- |
| Malnad College of Engineering (2023 — 2027) | `public/images/journey/mce-campus-01.webp` | Official MCE Hassan Gallery (`mcehassan.ac.in`) |
| Malnad College of Engineering (2023 — 2027) | `public/images/journey/mce-library-01.webp` | Official MCE Hassan Website (`mcehassan.ac.in`) |
| Malnad College of Engineering (2023 — 2027) | `public/profile.jpg` | Personal studio portrait |
| 1st Place — NeuroNex 2026 Hackathon | `public/images/journey/neuronex-award-01.webp` | User-supplied NeuroNex 1st Place Certificate (RIT Hassan) |

---

## 2. Pending Photograph Slots (7 Remaining)

| # | Milestone | Exact Filename | Aspect Ratio | Recommended Resolution | Formats |
| :- | --- | --- | --- | --- | --- |
| 1 | DevOps Intern — Crystallize Technologies (Jan — Apr 2024) | `crystallize-internship-01.jpg` | `4:3` | `1600 × 1200 px` | JPG, JPEG, WebP, PNG |
| 2 | DevOps Intern — Crystallize Technologies (Jan — Apr 2024) | `crystallize-team-02.jpg` | `4:3` | `1600 × 1200 px` | JPG, JPEG, WebP, PNG |
| 3 | 1st Place — NeuroNex 2026 Hackathon (2026) | `neuronex-team-02.jpg` | `4:3` | `1600 × 1200 px` | JPG, JPEG, WebP, PNG |
| 4 | Published Research & Production Systems (Mid — Late 2026) | `ijsrem-paper-01.jpg` | `4:3` | `1600 × 1200 px` | JPG, JPEG, WebP, PNG |
| 5 | Published Research & Production Systems (Mid — Late 2026) | `systems-desk-01.jpg` | `4:3` | `1600 × 1200 px` | JPG, JPEG, WebP, PNG |
| 6 | Engineering NudiSetu (December 2026 – Present) | `nudisetu-build-01.jpg` | `4:3` | `1600 × 1200 px` | JPG, JPEG, WebP, PNG |
| 7 | Engineering NudiSetu (December 2026 – Present) | `nudisetu-setup-02.jpg` | `4:3` | `1600 × 1200 px` | JPG, JPEG, WebP, PNG |

---

## 3. How to Add a Photograph

1. Copy the file into `public/images/journey/` matching the exact filename above (case-sensitive on Vercel).
2. In `data/journeyData.ts`, change `available: false` to `available: true` on that photo entry (and optionally update `caption`).
3. If you supply a `.webp` or `.png` instead of `.jpg`, update both `src` and `filename` in `data/journeyData.ts`.
