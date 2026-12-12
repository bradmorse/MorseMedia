// Update 9.13: real video work shown on the video production page (with VideoObject schema for video search).
// Only add videos Morse Media actually made. Each plays from its poster frame on click (components/ListingVideo).

import { heroFilm } from './hero';
import { listings, type ListingVideo } from './real-estate-portfolio';

export type VideoWork = {
  /** Shown above the video, e.g. "Real estate · Listing video". */
  eyebrow: string;
  title: string;
  summary: string;
  video: ListingVideo;
  /** Where to see more of this kind of work. */
  link?: { href: string; label: string };
};

const barn = listings.find((listing) => listing.slug === 'barn-home');

export const videoWork: VideoWork[] = [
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
