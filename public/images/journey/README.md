# Journey Photographs Upload Guide

Place your real photographs inside this folder (`public/images/journey/`) using the **exact filenames** below. Once enabled in `data/journeyData.ts`, the **My Journey** timeline and lightbox render them automatically using Next.js `<Image>` optimization — **no changes to `components/sections/JourneySection.tsx` are required.**

---

## 1. Existing Verified Images (Already Active)

These real assets live outside this folder and should remain untouched:

- `/profile.jpg` — Studio portrait shown on **Malnad College of Engineering (2023 — 2027)**
- `/certificates/Hackthons Certificates/India's Biggest QUIZ Certificate.jpeg` — Verified certificate shown on **1st Place — NeuroNex 2026 Hackathon**

---

## 2. Pending Photograph Slots (9 Images)

| # | Milestone | Exact Filename | Recommended Aspect Ratio | Recommended Resolution | Supported Formats |
| :- | --- | --- | --- | --- | --- |
| 1 | Malnad College of Engineering (2023 — 2027) | `mce-campus-01.jpg` | `4:3` | `1600 × 1200 px` (min `1200 × 900`) | JPG, JPEG, WebP, PNG |
| 2 | DevOps Intern — Crystallize Technologies (Jan — Apr 2024) | `crystallize-internship-01.jpg` | `4:3` | `1600 × 1200 px` (min `1200 × 900`) | JPG, JPEG, WebP, PNG |
| 3 | DevOps Intern — Crystallize Technologies (Jan — Apr 2024) | `crystallize-team-02.jpg` | `4:3` | `1600 × 1200 px` (min `1200 × 900`) | JPG, JPEG, WebP, PNG |
| 4 | 1st Place — NeuroNex 2026 Hackathon (2026) | `neuronex-award-01.jpg` | `4:3` | `1600 × 1200 px` (min `1200 × 900`) | JPG, JPEG, WebP, PNG |
| 5 | 1st Place — NeuroNex 2026 Hackathon (2026) | `neuronex-team-02.jpg` | `4:3` | `1600 × 1200 px` (min `1200 × 900`) | JPG, JPEG, WebP, PNG |
| 6 | Published Research & Production Systems (Mid — Late 2026) | `ijsrem-paper-01.jpg` | `4:3` | `1600 × 1200 px` (min `1200 × 900`) | JPG, JPEG, WebP, PNG |
| 7 | Published Research & Production Systems (Mid — Late 2026) | `systems-desk-01.jpg` | `4:3` | `1600 × 1200 px` (min `1200 × 900`) | JPG, JPEG, WebP, PNG |
| 8 | Engineering NudiSetu (December 2026 – Present) | `nudisetu-build-01.jpg` | `4:3` | `1600 × 1200 px` (min `1200 × 900`) | JPG, JPEG, WebP, PNG |
| 9 | Engineering NudiSetu (December 2026 – Present) | `nudisetu-setup-02.jpg` | `4:3` | `1600 × 1200 px` (min `1200 × 900`) | JPG, JPEG, WebP, PNG |

*(Note: All nine slots currently render inside `aspect-[4/3]` containers with `object-cover object-top`. Keep faces and important subjects near the upper-center of the frame, and aim for compressed files under ~500 KB each for fast loading.)*

---

## 3. How to Add a Photograph

1. **Copy the image** into `public/images/journey/` using the exact filename from the table above (filenames are case-sensitive on Linux/Vercel deployments).
   - If you use `.webp` or `.png` instead of `.jpg`, update both `src` and `filename` on the matching entry in `data/journeyData.ts`.
2. **Enable the photo in `data/journeyData.ts`**:
   Find the matching photo object inside `JOURNEY_MILESTONES` and change:
   ```ts
   available: false,
   ```
   to:
   ```ts
   available: true,
   ```
   Optionally update `caption` to describe the real moment (e.g., `"Receiving 1st Place trophy at RIT Hassan"`).
3. **Save and verify locally**:
   Run `npm run dev` (or `npm run build && npm run start`), scroll to **My Journey** (`#journey`), confirm the placeholder is replaced by your photo, and click it to verify it opens inside the lightbox.

No edits to `components/sections/JourneySection.tsx` or `components/ui/JourneyLightbox.tsx` are needed — both read directly from `data/journeyData.ts`.
