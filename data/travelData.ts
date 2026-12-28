export interface TravelPhoto {
  id: string;
  src: string;
  filename: string;
  alt: string;
  caption: string;
  aspect: 'wide' | 'standard' | 'portrait';
  /** Set true only when your real photograph exists in public/images/travel/ */
  available: boolean;
}

export interface TravelVideo {
  id: string;
  title: string;
  description: string;
  /** 'local' for MP4/WebM in public/videos/travel/, or 'youtube' / 'vimeo' for external embeds */
  sourceType: 'local' | 'youtube' | 'vimeo';
  /** Local path (e.g. /videos/travel/clip-01.mp4) OR external watch/embed URL */
  src: string;
  filename?: string;
  /** Optional poster thumbnail in public/images/travel/ */
  poster?: string;
  posterAvailable?: boolean;
  aspect?: 'wide' | 'vertical';
  /** Set true only when the real video file or external URL is configured */
  available: boolean;
}

export interface TravelDestination {
  id: string;
  index: string;
  name: string;
  location: string;
  country: string;
  date: string;
  description: string;
  photos: TravelPhoto[];
  videos: TravelVideo[];
}

/**
 * Sample destination slots prepared for Roshan's own travel photography & videos.
 * No locations have been invented and no stock photos are used.
 * Drop real files into public/images/travel/ and public/videos/travel/,
 * update these entries, and flip `available: true`.
 */
export const TRAVEL_DESTINATIONS: TravelDestination[] = [
  {
    id: 'destination-01',
    index: '01',
    name: 'Destination Slot 01',
    location: 'Add city or region',
    country: 'Add country',
    date: 'Add year / month',
    description:
      'Replace this slot with your own trip memory — what drew you there, favorite moments, and photos or clips captured along the way.',
    photos: [
      {
        id: 'dest-01-photo-01',
        src: '/images/travel/destination-01-01.webp',
        filename: 'destination-01-01.webp',
        alt: 'Featured landscape photograph for Destination 01',
        caption: 'Add hero trip photo at public/images/travel/destination-01-01.webp',
        aspect: 'wide',
        available: false,
      },
      {
        id: 'dest-01-photo-02',
        src: '/images/travel/destination-01-02.webp',
        filename: 'destination-01-02.webp',
        alt: 'Second travel photograph for Destination 01',
        caption: 'Add photo at public/images/travel/destination-01-02.webp',
        aspect: 'standard',
        available: false,
      },
      {
        id: 'dest-01-photo-03',
        src: '/images/travel/destination-01-03.webp',
        filename: 'destination-01-03.webp',
        alt: 'Third travel photograph for Destination 01',
        caption: 'Add photo at public/images/travel/destination-01-03.webp',
        aspect: 'standard',
        available: false,
      },
    ],
    videos: [
      {
        id: 'dest-01-video-01',
        title: 'Travel Video Slot 01',
        description:
          'Add an optimized MP4/WebM clip in public/videos/travel/ or link a YouTube / Vimeo travel reel.',
        sourceType: 'local',
        src: '/videos/travel/destination-01-clip-01.mp4',
        filename: 'destination-01-clip-01.mp4',
        poster: '/images/travel/destination-01-poster.webp',
        posterAvailable: false,
        aspect: 'wide',
        available: false,
      },
    ],
  },
  {
    id: 'destination-02',
    index: '02',
    name: 'Destination Slot 02',
    location: 'Add city or region',
    country: 'Add country',
    date: 'Add year / month',
    description:
      'Replace this slot with another favorite trip — mountain road, coastal town, festival, or weekend trek.',
    photos: [
      {
        id: 'dest-02-photo-01',
        src: '/images/travel/destination-02-01.webp',
        filename: 'destination-02-01.webp',
        alt: 'Primary travel photograph for Destination 02',
        caption: 'Add photo at public/images/travel/destination-02-01.webp',
        aspect: 'standard',
        available: false,
      },
      {
        id: 'dest-02-photo-02',
        src: '/images/travel/destination-02-02.webp',
        filename: 'destination-02-02.webp',
        alt: 'Secondary travel photograph for Destination 02',
        caption: 'Add photo at public/images/travel/destination-02-02.webp',
        aspect: 'standard',
        available: false,
      },
    ],
    videos: [],
  },
];

export const STANDALONE_TRAVEL_VIDEOS: TravelVideo[] = [
  {
    id: 'travel-reel-external',
    title: 'External Highlight Reel (YouTube / Vimeo)',
    description:
      'Recommended for longer or high-resolution clips to keep the Git repository lightweight. Set sourceType to "youtube" or "vimeo" and paste the link.',
    sourceType: 'youtube',
    src: '',
    poster: '/images/travel/reel-poster-01.webp',
    posterAvailable: false,
    aspect: 'wide',
    available: false,
  },
];
