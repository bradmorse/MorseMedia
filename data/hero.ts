/**
 * Home page background film (Update 8; vertical phone cut since Update 9.13).
 * To change it: add new files with a new version number (the video folder is cached for a year),
 * then point these paths at them. Keep each clip short, silent and under ~7 MB.
 */
export const heroFilm = {
  /** Screens that get the vertical cut and its poster: phones held upright or sideways up to 767 px wide. */
  mobileQuery: '(max-width: 767px)',
  /** 1920 × 1080 H.264, no audio — the full 16:9 frame with the film's cinematic letterbox bars. Tablets, laptops, desktops. */
  wide: '/video/hero-film-wide-v2.mp4',
  /**
   * 720 × 1280 H.264, no audio — a true vertical cut for phones only: a 9:16 slice of the 4K original's picture
   * area (letterbox bars removed), so the film fills a phone screen edge to edge.
   */
  vertical: '/video/hero-film-vertical-v3.mp4',
  /** First frame of the wide film (with bars). Shown while the video loads, and instead of it for reduced motion or Save-Data. */
  poster: '/images/hero/hero-film-poster-v2.webp',
  /** First frame of the vertical cut (720 × 1280), the phone poster. */
  verticalPoster: '/images/hero/hero-film-poster-vertical-v3.webp',
  posterAlt: 'Forest trail in summer, the opening shot of a short film by Bradley Morse',
  caption: 'Film by Bradley Morse',
};
