# Travel Videos Guide

Use this folder (`public/videos/travel/`) for **short, optimized local clips only**.

## Supported Formats
- **Local files**: `.mp4` (H.264 / AAC recommended) and `.webm` (VP9 recommended)
- **External hosting (recommended for longer clips)**: **YouTube** or **Vimeo** URLs (keeps the Git repository lightweight and fast to clone/deploy)

## Size & Performance Tips
- Keep local video files small (ideally **under 15–20 MB**, `720p` or `1080p`, 15–45 seconds).
- Avoid committing raw 4K camera footage into Git — upload long videos to YouTube (Unlisted or Public) or Vimeo and reference the link inside `data/travelData.ts`.
- Videos **never autoplay with sound**; they use `preload="none"` and native controls with fullscreen support (and click-to-load embeds for YouTube/Vimeo).

## Starter Local Slot
- `destination-01-clip-01.mp4` (paired with optional poster `/images/travel/destination-01-poster.webp`)

## How to Enable a Video in `data/travelData.ts`
- **Local MP4/WebM**: Place file here, set `sourceType: 'local'`, `src: '/videos/travel/your-clip.mp4'`, and `available: true`.
- **YouTube**: Set `sourceType: 'youtube'`, `src: 'https://www.youtube.com/watch?v=VIDEO_ID'`, and `available: true`.
- **Vimeo**: Set `sourceType: 'vimeo'`, `src: 'https://vimeo.com/VIDEO_ID'`, and `available: true`.
