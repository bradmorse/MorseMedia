// Update 9.13: real video work shown on the video production page (with VideoObject schema for video search).
// Only add videos Morse Media actually made. Each plays from its poster frame on click (components/ListingVideo).

import { heroFilm } from './hero';
import { isoDuration, listings, type ListingVideo } from './real-estate-portfolio';
import { siteUrl } from '../lib/seo';

export type VideoWork = {
  /** Shown above the video, e.g. "Real estate · Listing video". */
  eyebrow: string;
  title: string;
  summary: string;
  video: ListingVideo;
  /** Where to see more of this kind of work. */
  link?: { href: string; label: string };
  /** Shown first, across the full width, with the copy beside the player. */
  featured?: boolean;
};

/**
 * Update 9.17: "Love Takes Miles", Brad's 1:21 short film (source: Lovetakesmilesfinal.mp4, 4K 60 fps,
 * a 4:3 picture inside a 16:9 frame). The web cut drops the black side bars: 1280 × 960, 29.97 fps,
 * 2-pass x264 at 2 Mbit/s with light denoise, AAC 128k stereo, faststart, 21.5 MB.
 * Also featured at the top of /portfolio.
 */
export const loveTakesMiles: VideoWork = {
  eyebrow: 'Short film · Personal work',
  title: 'Love Takes Miles',
  summary: 'An 80-second road film. It opens in black and white on a New England home while the car is packed, turns to color once the drive begins, follows the route on a moving map over highways and bridges, and ends on a city street at night. Low, wide angles and match cuts carry the story without a word on screen.',
  video: {
    src: '/video/love-takes-miles-v1.mp4',
    poster: '/images/films/love-takes-miles-poster-v1.webp',
    title: 'Short film',
    description: 'Love Takes Miles, a short film by Bradley Morse: a New England home and a car being packed in black and white, the drive in color under a moving route map, and a city street at night at the end of the road.',
    width: 1280,
    height: 960,
    duration: 80.6,
    uploadDate: '2026-12-17',
  },
  featured: true,
};

const barn = listings.find((listing) => listing.slug === 'barn-home');

export const videoWork: VideoWork[] = [
  loveTakesMiles,
  ...(barn?.video ? [{
    eyebrow: 'Real estate · Listing video',
    title: 'Barn-style home tour',
    summary: 'A 90-second walkthrough filmed in the same visit as the listing photos: the approach across the pond, the main rooms, the upstairs and the outdoor living spaces.',
    video: barn.video,
    link: { href: '/portfolio/real-estate#barn-home', label: 'See the listing photos' },
  }] : []),
  {
    eyebrow: 'Short film · Personal work',
    title: 'Summer in the woods',
    summary: 'A 20-second film of forest trails, wildflowers and fast water: the cinematic look, color and pacing that go into every brand film. It also plays behind the home page.',
    video: {
      src: heroFilm.wide,
      poster: heroFilm.poster,
      title: 'Short film',
      description: 'A 20-second nature film by Bradley Morse: a forest trail in summer, a wildflower over moving water, stone steps through the woods and a rushing river, framed with cinematic letterbox bars.',
      width: 1920,
      height: 1080,
      duration: 19.8,
      uploadDate: '2026-10-29',
      hasSound: false,
    },
  },
];

/** schema.org VideoObject for one film, for video search (video page and portfolio). */
export function videoObjectSchema(work: VideoWork) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: work.title,
    description: work.video.description,
    thumbnailUrl: siteUrl + work.video.poster,
    contentUrl: siteUrl + work.video.src,
    uploadDate: work.video.uploadDate,
    duration: isoDuration(work.video.duration),
    width: work.video.width,
    height: work.video.height,
    creator: { '@id': `${siteUrl}/#business` },
  };
}

/** Video sitemap entry for one film. */
export function videoSitemapEntry(work: VideoWork) {
  return {
    title: work.title,
    thumbnail_loc: siteUrl + work.video.poster,
    description: work.video.description,
    content_loc: siteUrl + work.video.src,
    duration: Math.round(work.video.duration),
    publication_date: work.video.uploadDate,
  };
}
