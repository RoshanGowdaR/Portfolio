# Travel Photographs Guide

Place your real travel photographs inside `public/images/travel/` using optimized **WebP**, **JPG**, **JPEG**, or **PNG** files.

## Recommended Sizes & Formats
- **Wide / Hero photos (`aspect: 'wide'`)**: `1600 × 1000 px` (`16:10`), target `< 400 KB`
- **Standard photos (`aspect: 'standard'`)**: `1200 × 900 px` (`4:3`), target `< 300 KB`
- **Portrait photos (`aspect: 'portrait'`)**: `900 × 1200 px` (`3:4`), target `< 300 KB`
- **Video posters**: `1280 × 720 px` (`16:9`), WebP or JPG

## Starter Slot Filenames (match `data/travelData.ts`)
- `destination-01-01.webp`
- `destination-01-02.webp`
- `destination-01-03.webp`
- `destination-01-poster.webp` (optional video poster)
- `destination-02-01.webp`
- `destination-02-02.webp`
- `reel-poster-01.webp` (optional external video poster)

## How to Add Your Own Destinations
1. Copy your photos into this folder (filenames are case-sensitive on Vercel).
2. Open `data/travelData.ts`.
3. Update `name`, `location`, `country`, `date`, `description`, `alt`, and `caption`.
4. Flip `available: true` on each photo you added.
5. Add or remove destination objects freely — `TravelSection.tsx` and `TravelLightbox.tsx` adapt automatically.
