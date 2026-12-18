# Morse Media — Update 9.18 (December 18, 2026)

Version 9.18.0. The site's email address is now brad@morsemedia.co.

- **Why:** hello@morsemedia.co has no mailbox in Titan (only brad@ exists), so mail sent straight to it bounced. A landscaping company hit the bounce on Dec 18 and got through on the contact form instead.
- **Changed:** `data/business.ts` (`email`, which feeds the header menu, footer, contact page, home CTA and the business schema), the contact and newsletter API fallbacks, the real estate pages' mailto links, the error page, the privacy page, the form's fallback link and the real estate checklist's print footer.
- **Not changed:** the contact form still sends from `CONTACT_EMAIL_FROM` through Resend, which needs no mailbox, with the visitor as reply-to. `tests/update-9-18.test.ts` keeps hello@ off the site.

---

# Morse Media — Update 9.17 (December 17, 2026)

Version 9.17.0. Brad's short film "Love Takes Miles" goes on the site.

- **Source:** `Lovetakesmilesfinal.mp4` from Brad's Desktop (4K, 59.94 fps, 1:21, stereo; a 4:3 picture inside a 16:9 frame).
- **Web cut:** `public/video/love-takes-miles-v1.mp4`: side bars cropped off (2880 × 2160 at x = 480), 1280 × 960, 29.97 fps, light denoise, 2-pass x264 at 2 Mbit/s, AAC 128k, faststart, 21.5 MB. Poster `public/images/films/love-takes-miles-poster-v1.webp` (the in-car frame at 0:52, 1440 × 1080), with a blur placeholder (the placeholder script now also reads `public/images/films`).
- **Portfolio:** a "Featured film" section right after the intro (`#film`): the player beside a short note and a link to video production. VideoObject schema on the page and a video sitemap entry.
- **Video production page:** the film leads "Watch the work" as a full-width featured item; the barn tour and the nature film follow. Schema and sitemap entries come from `videoObjectSchema` / `videoSitemapEntry` in `data/video-work.ts`.
- **Players keep each video's shape:** `ListingVideo` sizes its frame from the video's width and height (16:9 tours, the 4:3 film), so nothing is cropped or boxed.
- Sitemap `lastModified` Dec 17 for /portfolio and /services/video-production. `tests/update-9-17.test.ts`.

---

# Morse Media — Update 9.16 (December 16, 2026)

Version 9.16.0. A new Nashville guide aimed at the searches that already bring the site impressions, and a sharper title for the Franklin & Brentwood page.

- **New guide, /guides/nashville-video-locations** ("Where to Film Reels and Video in Nashville"): the Gulch, Lower Broadway and Printers Alley, the pedestrian bridge, Germantown and more, with when the city requires a film permit and what one involves ($230 permit, Metro Parks film fees, insurance, drones), checked against nashville.gov in December 2026. Links to the social media video page.
- Linked from the Nashville photo spots guide (related list and the permit section), the short-form video guide and the social media video page.
- **Franklin & Brentwood area page:** title "Franklin & Brentwood Commercial Photographer" and a description that leads with commercial photography (Search Console shows "commercial photography franklin tn" landing there at position ~57).
- Guides index description mentions video spots. Tests: `tests/update-9-16.test.ts`; the 9.9 guide price test now allows the city's permit fees and insurance minimum.

---

# Morse Media — Update 9.15 (December 14, 2026)

Version 9.15.0. Pages aimed at the photo and event searches the site already shows up for, and stronger internal links to them.

- **Why:** Search Console (last 3 months, Dec 14) showed "brand photographer nashville" (19 impressions, position ~68), "nashville branding photographer", "nashville corporate event photographer" and "event video production services in nashville" (23 impressions, position ~69) all landing on the general photography or video pages.
- **Three photography pages at `/services/photography/<slug>`:** brand-photography ("Brand Photographer in Nashville, TN"), headshots ("Headshots & Team Photos in Nashville") and event-photography ("Event Photographer in Nashville, TN"). Each has its own uses, process, deliverables, packages, FAQs, guides and Service, FAQPage and breadcrumb schema. Content is in `data/photo-types.ts`; the route is `app/services/photography/[type]/page.tsx` and reuses the video type page layout.
- **Event video page:** `/services/video-production/event-video` ("Event Video Production in Nashville"), added to `data/video-types.ts`, so the video page's "Kinds of video" and /services list it automatically.
- **Links:** /services/photography has a "Kinds of photography" section; /services lists the three pages under the photography card; the headshot, event photography, brand photography cost and event videography guides now send their main button to the matching page. Sitemap: 45 URLs.
- **Small fixes:** the /guides title is shorter (it was cut off in search results); the video page names Bradley Morse as a videographer; `knowsAbout` adds event video production.
- Prices all come from `data/proof.ts`. No clients, results or quotes were added.
- `tests/update-9-15.test.ts` (also checks that no sentence repeats across the seven photo and video type pages); `tests/update-9-13.test.ts` and `tests/update-9-9.test.ts` updated.

---

# Morse Media — Update 9.14 (December 14, 2026)

Version 9.14.0. A Small Business Websites service, so website prospects who reply land on a real page with prices and samples.

- **New page, /services/websites** ("Small Business Website Design in Nashville"): what's included, the process, packages, FAQs, local copy, and Service, FAQPage and breadcrumb schema. Content is in `data/services.ts`.
- **Packages** (`data/proof.ts`, shown on the page and in the /services grid, now 12 cards):
  - Starter Website from $950 (one page).
  - Business Website from $1,800 (up to six pages, a form, search setup).
  - Website + Photos from $2,600 (adds a half-day shoot and 25 edited photos).
  - Website Care Plan from $75 / month (`websiteCarePlan`), shown under the packages. Domain and hosting stay in the client's name.
- **Concept designs:** three homepage concepts for made-up businesses (auto repair, shoe repair, antique market) and a phone view, labeled as concepts, in `data/website-concepts.ts` and `public/images/websites/`. They are listed in the image sitemap. The page also notes that morsemedia.co itself is Morse Media's work.
- **Contact form:** new "Website" project type; every websites link pre-selects it.
- **Links:** a Websites card (05) on /services, a "Small business websites" link on the home page (the home grid stays on the four photo and video services), the footer and site search, and the site-wide OfferCatalog and `knowsAbout`.
- `tests/update-9-14.test.ts`; `tests/nashville.test.ts` now expects five services.

---

# Morse Media — Update 9.13 (December 11, 2026)

Version 9.13.0. A vertical hero film for phones, new video production pages aimed at the searches the site already appears for, and UI, speed and structured-data fixes.

- **Vertical hero film on phones:**
  - Phones up to 767 px wide (`heroFilm.mobileQuery` in `data/hero.ts`) now play `hero-film-vertical-v3.mp4`: 720 × 1280, a 9:16 slice of the 4K original with no letterbox bars, so the film fills the screen. It is the vertical cut from Update 8, re-encoded once with square pixels (3.7 MB).
  - Its first frame, `hero-film-poster-vertical-v3.webp`, is the phone poster, served through `<picture>`, so phones never download or flash the wide poster with bars. Tablets, laptops and sideways phones keep the full 16:9 frame with its bars.
  - Rotating a phone past the breakpoint swaps the film. `hero-film-portrait-v2.mp4` (the barred phone cut) is removed.
  - The poster is fetched at high priority. The site no longer preloads it, because preload hints travelled with every prefetch of the home page and downloaded the poster on other pages.
- **Video production pages:** Search Console showed "video production nashville" searches, plus corporate, commercial and social media variants, landing on the video page at positions 70–90.
  - Three new pages at `/services/video-production/<slug>`: corporate-video, commercial-video and social-media-video. Each has its own uses, process, deliverables, packages, FAQs, guides and Service, FAQPage and breadcrumb schema. Content is in `data/video-types.ts`.
  - /services/video-production adds a "Kinds of video" section linking them, and "Watch the work": the barn-home listing tour and the short film, with VideoObject schema and video sitemap entries (`data/video-work.ts`).
  - /services links the three pages under the video card.
- **Photography page:** retitled "Commercial & Brand Photographer in Nashville", with a matching H1 and description, for the "commercial photography/photographer" searches it gets.
- **Search snippets:** guide titles that would pass 60 characters with " | Morse Media" drop the suffix, so the searched words stay visible.
- **Structured data:** Bradley Morse is one Person entity (`#bradley-morse`), referenced as the business founder and as the author of every guide.
- **UI and UX:**
  - Phones get a slim "Call / Get a quote" bar after the first screen. It hides near the footer and never appears on /contact or /checkout (`components/MobileActionBar.tsx`).
  - The home services grid is one column on phones.
  - The home closing CTA shows the phone number next to the email.
  - The guide byline link is underlined (WCAG 1.4.1).
  - The silent short film's play button doesn't promise sound.
- **Measured locally (Lighthouse, mobile):** home performance 80 → 93 (LCP 3.4 s → 2.6 s); guide accessibility 96 → 100; the new pages score 99 / 100 / 96 / 100.
- `tests/update-9-13.test.ts`; `tests/hero-video.test.ts` updated.

---

# Morse Media — Update 9.11 (December 8, 2026)

Version 9.11.0. On-page SEO for the searches the site already shows up for, plus internal links.

- **/services/video-production:**
  - The title is now "Video Production in Nashville, TN" (was "Nashville Videographer & Video Production"), and the description opens with the same phrase. Search Console showed most impressions on "video production nashville" variants, at position about 70.
  - New section: "A Nashville video production studio, start to finish."
  - Two new FAQs: filming outside Nashville, and city film permits.
- **/services/photography:** new section "Brand photography for Nashville businesses." and an FAQ on working outside Nashville.
- **/services/monthly-content:** new section "Fresh content for Nashville businesses, every month."
- **Guide links:** each of those service pages now links to its matching guides, and /real-estate links to the three real estate guides under its new Areas section.
- **New fields in `data/services.ts`:** `localCopy` and `guides`, rendered in `app/services/[slug]/page.tsx`. Styles are at the end of `app/refinements.css`.
- `tests/update-9-11.test.ts`.

---

# Morse Media — Update 9.10 (December 8, 2026)

Version 9.10.0. Real estate photography pages by area, aimed at searches like "real estate photographer Franklin TN".

- **Five pages at `/real-estate/<slug>`:** nashville, franklin-brentwood, hendersonville-gallatin, murfreesboro-smyrna and mt-juliet-lebanon.
- **Each page is written for its market.** It has its own intro, the kinds of homes found there, tips for listings in that area and its own FAQs. A test fails if a sentence is copied between pages.
- **What each page shares:** the listing packages, the portfolio cards, the booking form and links to the other areas and to related guides.
- **Schema:** Service (with areaServed and offers), FAQPage and a breadcrumb.
- **Linked from:**
  - /real-estate, in a new "Areas" section before the FAQs
  - each matching /areas page, under "Planning ahead"
  - the sitemap
- **Files:**
  - `data/real-estate-towns.ts`
  - `app/real-estate/[town]/page.tsx` (static params, `dynamicParams = false`)
  - styles at the end of `app/refinements.css`
  - `tests/update-9-10.test.ts`

---

# Morse Media — Update 9.9 (December 7, 2026)

Version 9.9.0. Guides for search: eight practical articles, linked quietly.

- **/guides** index plus eight articles at `/guides/<slug>`:
  - nashville-photo-spots
  - real-estate-photography-cost-nashville
  - real-estate-video-worth-it
  - twilight-real-estate-photos
  - video-production-cost-nashville
  - hiring-a-video-production-company-nashville
  - headshot-session-guide
  - short-form-video-for-local-business
- Each article has an Article schema (author Bradley Morse), an FAQPage schema where it has quick answers, a breadcrumb, a table of contents, a call to action to the matching service page, related guides and sources.
- **Linked only from the footer** ("Studio → Guides"), not from the main navigation. Listed in the sitemap.
- Prices quoted in the guides come from `data/proof.ts`, and a test fails if they drift. Permit fees and Cheekwood rules were checked December 2026, with sources listed on the page.
- Files:
  - `data/guides.ts` (content)
  - `app/guides/page.tsx`, `app/guides/[slug]/page.tsx` and `components/GuideText.tsx` (renders `[words](/path)` links)
  - styles at the end of `app/refinements.css`
  - `tests/update-9-9.test.ts`

---

# Morse Media — Update 9.8 (December 4, 2026)

Version 9.8.0. Brad's Nashville photographs, shown prominently.

- **Home page**: a new "Nashville, through my lens." section sits right under the hero facts, before "What Morse Media does": the downtown skyline from the pedestrian bridge as a wide banner, with the Parthenon in Centennial Park and a Gothic tower through autumn leaves side by side below it. Each photo opens full screen (arrows, arrow keys or swipe).
- **/portfolio**: the header mosaic now leads with the tower photo (was the New Hampshire storm), and the same Nashville section follows the header, before the real estate listings (`#nashville`).
- **/areas/downtown-midtown**: the page backdrop is now the skyline photo instead of a New England placeholder.
- Photos: `public/images/photos/nashville-skyline-from-the-bridge.webp`, `parthenon-in-autumn.webp` (2048 × 1365) and `tower-through-the-leaves.webp` (1602 × 2048), WebP q84, colour profile kept, no camera metadata. Data in `data/nashville.ts`; section in `components/NashvilleBand.tsx`; styles at the end of `app/refinements.css`. Blur placeholders added; sitemap lists the photos for the home page and portfolio.
- `tests/update-9-8.test.ts`.

---

# Morse Media — Update 9.7 (November 9, 2026)

Version 9.7.0. A second real estate listing: **Farmhouse with an attached barn**, an exteriors-only shoot of 9 photos.

- **/portfolio/real-estate** shows it after the barn home (`#farmhouse-barn`): the full front of the property leads, then a walk around the house and barn — front porch, cedar-shingled wing, back of the home, house to barn, barn gable end, barn from the road — and the fenced backyard. Same grid and full-screen viewer as the barn home. No town or address shown.
- **Preview cards**: `/portfolio` and `/real-estate` now show both listings (lead photo plus the porch, shingled wing and house-to-barn shots). Card copy no longer assumes a single listing ("See real listing shoots.", "Listing shoots, shown in the order an agent would post them…").
- The barn home stays first, so the `/real-estate` header photo, the video tour and the home and services tiles are unchanged.
- Photos: `public/images/real-estate/farmhouse-barn/01-…09-….webp` (2048 px wide, WebP q84, no camera metadata). Listing in `data/real-estate-portfolio.ts` (new `photosFrom(slug)` helper); blur placeholders regenerated; sitemap now lists 33 listing photos.
- `tests/update-9-7.test.ts`.

---

# Morse Media — Update 9.6 (November 5, 2026)

Version 9.6.0. Design pass: one typeface for everyone, photos instead of decorative backgrounds, calmer details.

- **Typeface**: the site now loads Inter (the font on the business card and link-preview card), self-hosted through `next/font`, so every visitor sees the same type. Before, it used whatever the device had: Helvetica Neue on Apple devices, Arial on Windows, Roboto on Android. Large titles use Inter's display cut automatically.
- **/real-estate** opens with the front of the barn home beside the copy (full brightness, links to the listing) instead of grid lines. **/services** opens on the barn home's family room ("under one roof") instead of grid lines and rings. The faint grid behind the portfolio header is gone too.
- **Services**: the "4 services / 1 point of contact / 48 hrs" boxes are replaced by three pieces of real work — listing photography, the video tour and landscape photography — each linking to the portfolio (`servicesStrip` in `data/showcase.ts`).
- **Home**: "What Morse Media does" is now in the site's green-black palette (it was neutral grey) and no longer repeats the logo under the header. The large "Recent work" video tile crops past the boulder so the house sits whole in the frame (`position` on showcase tiles).
- **Small text**: menu, buttons and labels go from 9–10 px to 11–11.5 px.
- `tests/update-9-6.test.ts`.

---

# Morse Media — Update 9.5.1 (November 5, 2026)

Version 9.5.1. The barn home video tour's thumbnail is now the video's opening frame (the house seen past the granite boulder, across the lawn and pond) instead of the frame at 6 seconds. It shows wherever the tour appears: `/portfolio/real-estate`, `/real-estate`, the home page's "Recent work" band, the VideoObject schema and the video sitemap. New file `/images/real-estate/barn-home/tour-poster-v2.webp` (1920 × 1080, taken from the first frame of `barn-home-tour-v1.mp4`, so the picture doesn't jump when playback starts); the old `tour-poster.webp` is removed. Poster file names now carry a version like the videos, because images are cached for a week.

---

# Morse Media — Update 9.5 (November 4, 2026)

Version 9.5.0. Design refinement: the work comes first, and one consistent heading style.

- **Home, new "Recent work" band** (after the services): the barn home video tour large, with listing photography and landscape photography beside it, each linking to the work. Images and labels live in `data/showcase.ts`, so Nashville client work can replace them later.
- **Portfolio**: the header now shows a photo mosaic (a landscape photograph and two listing photos) beside the title instead of decorative rings. The page leads with images: the real estate listing and personal photography come before the written client case studies. Personal photography has an anchor, `/portfolio#personal-work`.
- **Headings**: page titles on the home, About, Contact and area pages are now sentence case like every other heading on the site (small labels stay uppercase). On short laptop screens titles also scale with the window height, so the home title no longer crowds the header.
- **"Why book" and About values cards**: the 01/02/03 numbers are now a readable accent label, without the large empty gap above each title.
- `tests/update-9-5.test.ts`.

---

# Morse Media — Update 9.4.1 (November 4, 2026)

Version 9.4.1. Home page title (browser tab, Google result, link previews) is now **Morse Media: Nashville Photography & Videography** (was "Nashville Photographer & Videographer | Morse Media"). Google updates its result after it recrawls the home page; requesting indexing in Search Console speeds that up.

---

# Morse Media — Update 9.4 (November 4, 2026)

Version 9.4.0. Video on the real estate page, a seller checklist, Google profile links.

- `/real-estate`: the barn home video tour now sits right under the two listing packages, next to a short note on what it shows and a link to the photos from the same shoot.
- New page `/real-estate/listing-photo-checklist` ("How to Prepare a Home for Listing Photos"): what to do the day before and the morning of the shoot, room by room, what to do if video is booked, and what sellers don't need to worry about. Tick boxes work on a phone; "Print the checklist" prints a clean black-and-white version; "Send to a seller" opens the phone's share sheet ("Copy link to send" on a computer). Linked from the prep section on `/real-estate`, the footer and site search; in the sitemap (20 pages) with Article schema.
- Google Business Profile: `business.google` in `data/business.ts` (place ID, profile and review links). The footer links "Morse Media on Google", the contact page has "Leave a Google review", and the business schema lists the profile (`sameAs`, `hasMap`). Short links: **morsemedia.co/review** opens Google's review box (send this to clients) and **morsemedia.co/reviews** opens the listing.
- GA events: `share` and `print_checklist` on the checklist.
- Audit fixes (live site checked Nov 4: 19 pages and 78 links/files all fine; Lighthouse mobile performance 89–95, accessibility, best practices and SEO 100 on 8 pages): the video play button's spoken name now matches its visible label ("Play Video tour, 1:30, with sound"); the About page logo no longer loads a 1600 px file on phones; the /real-estate video poster loads at the size it is shown.
- `tests/update-9-4.test.ts`.

---

# Morse Media — Update 9.3 (November 4, 2026)

Version 9.3.0. Video tour for the barn home listing.

- `/portfolio/real-estate`: the barn-style home now has its 90-second video tour (`/video/barn-home-tour-v1.mp4`, 1920 × 1080 H.264 with sound, web-optimized, under 25 MB) above the 24 photos. Only the poster frame (`/images/real-estate/barn-home/tour-poster.webp`) loads with the page; clicking it starts the video with sound and the browser's own controls.
- The listing eyebrow and the preview cards on `/portfolio` and `/real-estate` read "24 photos · 1:30 video tour".
- Search: VideoObject schema on the page and a video entry in the sitemap. GA records a `video_start` event when someone plays it.
- To add a video to another listing: put a versioned MP4 in `public/video/` and its poster in the listing's photo folder, then add `video` to the listing in `data/real-estate-portfolio.ts`. `tests/listing-video.test.ts` checks the file, size, length and poster.

---

# Morse Media — Update 9 (November 2, 2026)

Version 9.0.0. New real estate portfolio.

- New page `/portfolio/real-estate`: the barn-style home listing, all 24 photos in posting order (exteriors 01–07, outdoor living 08–11, interiors 12–24). The first photo is shown large; any photo opens full screen with previous/next buttons and arrow keys.
- Listings live in `data/real-estate-portfolio.ts`; photos in `public/images/real-estate/<listing>/` (2048 px WebP). Add another listing by adding an entry and its folder. No address or homeowner names are shown.
- Preview card for the listing on `/portfolio` ("Real estate portfolio") and `/real-estate` ("See a full listing shoot").
- Sitemap now has 19 pages; the new page lists all 24 photos for image search. Link previews use the Morse Media logo card, like the Portfolio page.
- `tests/real-estate-portfolio.test.ts` checks exteriors come first, every photo is on disk at its listed size, and the page is in the sitemap and linked.

---

# Morse Media — Update 8.3 (October 29, 2026)

Version 8.3.0. The footer and the home page "What Morse Media does" section now use the same compact logo as the header (circle the same height as the lettering). Lettering sizes are unchanged. The About page keeps the large original mark, and the email and search-engine logo are unchanged.

---

# Morse Media — Update 8.2 (October 29, 2026)

Version 8.2.0. Header logo tidied.

- New compact header logo `public/images/morse-media-logo-inline.png`: the circular mark is scaled to exactly the height of the MORSE MEDIA lettering (circle lines thickened slightly so they keep their weight). The lettering is the same size as before.
- The whole logo now sits inside the header's bottom line on desktop, after scrolling, and on phones (it used to hang below it). The footer keeps the original logo.
- `tests/header-logo.test.ts` checks the logo fits the header at every size.

---

# Morse Media — Update 8.1 (October 29, 2026)

Version 8.1.0. The hero film now keeps its cinematic letterbox bars.

- New cuts from the full 16:9 frame, bars included: `/video/hero-film-wide-v2.mp4` (1920 × 1080, 5.7 MB) and `/video/hero-film-portrait-v2.mp4` (720 × 1280 centre cut, bars kept, 3.2 MB), plus poster `/images/hero/hero-film-poster-v2.webp`. The v1 files (bars cropped) are removed.
- The closing fade is still trimmed so the loop is seamless (0–19.8 s).
- Only phones (screens taller than 2:3) get the portrait cut; tablets and wider use the full frame so the bars stay visible.
- `tests/hero-video.test.ts` now checks both cuts keep the full frame (1920 × 1080 and 720 × 1280).

---

# Morse Media — Update 8 (October 29, 2026)

Version 8.0.0. The home page hero is now a film instead of a photograph.

- **Hero film** (`data/hero.ts`, `components/HeroVideo.tsx`): Bradley's 20-second nature film plays silently on a loop behind the headline. Letterbox bars removed and the closing fade trimmed so it loops cleanly.
- Two cuts: 1920 × 960 for laptops and desktops (`/video/hero-film-wide-v1.mp4`, 5.8 MB) and 720 × 1280 for phones (`/video/hero-film-portrait-v1.mp4`, 3.6 MB). H.264, no audio, web-optimized.
- The first frame (`/images/hero/hero-film-poster-v1.webp`) loads first, so the page is just as fast; the film fades in once it is playing.
- A pause/play button sits beside the caption. Visitors who prefer reduced motion start paused; Save-Data connections never download the video; if a phone blocks autoplay (e.g. Low Power Mode) the still frame stays and the play button appears.
- `/video/*` is cached for a year, so new films get a new version number in the file name.
- `tests/hero-video.test.ts` checks the files (size, no audio, web-optimized), the player settings and the cache rule.
- **To change the film:** export a short, steady, silent clip, encode both cuts, add them with a new version number and update `data/hero.ts`.

---

# Morse Media — Update 7.1 (October 29, 2026)

Version 7.1.0. Links to the site now preview with the Morse Media logo.

- New link-preview card `public/images/og/morse-media-share.jpg` (1200 × 630): the logo on the site's dark background with "Photography & Video · Nashville, TN". Set in `lib/seo.ts` (`brandShareImage`).
- Used by the home page and every business page (services, service pages, real estate, areas, area pages, about, contact, portfolio) in place of the New England landscape photos. Case studies keep their own project photos.
- `tests/seo.test.ts` checks the card's size and that these pages don't switch back to a photo.
- Previews are cached by apps: iMessage may show the old photo for a link it has already displayed; Facebook and LinkedIn can be refreshed with their Sharing Debugger / Post Inspector.

---

# Morse Media — Update 7 (October 29, 2026)

Version 7.0.0. The site now focuses entirely on photo and video clients. The print shop is paused, not deleted.

## New in Update 7

**1. Print shop paused behind one switch** (`data/features.ts`)
- `/shop`, `/collections`, `/photography`, `/print-guide`, `/shipping-returns` and `/checkout` (and sub-pages) temporarily redirect (307) to `/portfolio`, and are left out of the sitemap, menu, footer, site search and home page. The bag is hidden, "Print or order question" is hidden from the contact form, and `/api/checkout` refuses orders.
- All print code and data is kept. **To relaunch:** set `NEXT_PUBLIC_PRINT_SHOP=on` in Vercel (Production) and redeploy — every print page, link and home-page section comes back as before. See `STORE-SETUP.md`.

**2. Built for winning clients**
- "Get a quote" button in the header (wide screens) and the mobile menu; every main call to action now says "Get a quote".
- Home page ends with "How booking works" (three steps), three reasons to book, and a "Tell me about your next shoot" call to action in place of the prints, collections and newsletter.
- Contact page opens on "Photo + video project" and explains what happens next (reply within two business days, written quote, one planned shoot).
- About, contact, 404, footer, site description and share text no longer mention prints while the shop is paused.

**3. Checks** — `tests/print-shop.test.ts` confirms the print data is kept, that paused print pages stay out of the sitemap and contact form, that the redirects are temporary, and that shared links are gated. The suite passes with the shop both off and on.

---

# Morse Media — Update 6 (October 28, 2026)

Version 6.0.0. Morse Media is now based in Nashville, Tennessee, graphic design is gone, and the site leads with photography and video services. Update 5 notes follow below.

## New in Update 6

**1. Based in Nashville** (`data/business.ts`)
- One file holds the city, state, region, counties and service-area cities. Titles, descriptions, the business schema (`addressLocality: Nashville`, `addressRegion: TN`, `areaServed`), footer, contact page, service pages, real estate page and welcome email all read from it.
- Area pages rewritten for Middle Tennessee (`data/areas.ts`): Downtown & Midtown, East Nashville, Franklin & Brentwood, Murfreesboro & Smyrna, Hendersonville & Gallatin, Mt. Juliet & Lebanon. Neighborhood areas use Place schema; city areas use City schema. Old New Hampshire area URLs redirect to `/areas`.
- Print collections keep their real locations (New Hampshire, Maine, Adirondacks) — those describe where the photographs were taken.

**2. Graphic design removed**
- Service page, package, contact-form option, home card, portfolio tags and copy are gone. `/services/graphic-design` redirects to `/services`.
- "Social media content" is now **Monthly Photo & Video Content** (`/services/monthly-content`; the old URL redirects): a monthly shoot delivering photos and vertical video, no graphics or posting management.

**3. Photo and video first**
- Home page leads with services: new hero, starting prices on each service card, client band, areas served, then prints and collections.
- Navigation: Services, Real Estate, Portfolio, Prints, About, Contact. Footer lists every service.
- Nine packages on `/services` (three per row): Brand Photography Session $950, Headshots & Team Portraits $450, Event Photography $600, Short-Form Video $1,800, Commercial & Brand Film $3,500, Event Highlight Film $1,200, Real Estate Listing $275, Listing Photo + Video $650, Monthly Photo & Video $1,400/month. Prices live in `data/proof.ts`; they were set by Claude for the Nashville market and should be reviewed.
- Real estate page shows both listing packages, an "Agent spotlight video" add-on and new FAQs about listing video and areas covered.
- Services page: new FAQ answers (photo + video on the same day, delivery times, licensing) with FAQPage structured data.
- Showreel: paste a YouTube or Vimeo link into `showreel.url` in `data/proof.ts` and it appears on the home page, the services page and the video production page.

**4. Contact form**
- Project types: Photography, Headshots & team portraits, Event coverage, Video production, Real estate photo & video, Monthly photo & video content, Photo + video project, plus print questions and image licensing (`data/inquiries.ts`).
- Licensing inquiries show only the fields that apply (no location, timeline or budget).
- Old links such as `?service=Graphic%20design`, `?service=Social%20media%20content` or `?service=Gift%20card` still land on a sensible option.

**5. Gift certificates retired**
- The `/gift-cards` page, shop band, footer and search links, contact-form option and styles are removed. `/gift-cards` and `/gift` redirect to `/shop`. Stripe promotion codes still work at checkout.

**6. Search engine optimization**
- Every title is keyword-first and fits Google's ~60-character limit with " | Morse Media" (e.g. "Nashville Photographer & Videographer | Morse Media"); every description is 120–155 characters. Service and area SEO text lives in `data/services.ts` (`seoTitle`, `seoDescription`, `h1`) and `data/areas.ts` (`title`, `description`).
- H1s now name Nashville on the services, service and real estate pages.
- Service pages gained four FAQs each (with FAQPage structured data) and links to the area pages where that service is popular. Footer links to all six area pages.
- Business schema adds a contact point and an offer catalog of the four services; services and areas pages add breadcrumbs; areas page lists every area (ItemList). `<html lang="en-US">`.

**7. Checks** — `tests/nashville.test.ts` confirms the location, that no design service or gift certificate remains, that every package pre-selects a real form option, that every service has a starting price and that SEO titles and descriptions stay within limits.

---

# Morse Media — Update 5 (October 16, 2026)

Version 5.0.0. This zip includes everything from Update 4 as well, so it can be applied on its own.

## New in Update 5

**1. Print-readiness guard** (`lib/print-quality.ts`, `data/print-masters.ts`)
- A print size is only offered for sale when its print master has at least 150 ppi at that size. Checkout re-checks it.
- `npm run masters:check -- "C:\path\to\masters"` measures your exported masters (JPEG, PNG, TIFF) and prints lines to paste into `data/print-masters.ts`.
- `npm run catalog:checklist` now shows print readiness and pixels needed for every SKU.

**2. Case studies** (`data/case-studies.ts`)
- Template pages at `/work/<slug>` with brief, approach, outcome, gallery, optional video and testimonial.
- They appear on Portfolio and on the matching service page automatically. Nothing shows until you add a real project (`/work` sends visitors to Portfolio until then).

**3. Real estate landing page** — `/real-estate` (also `/realtors`)
- Package and price, add-ons, how it works, a seller prep checklist agents can forward, FAQ (with FAQ structured data) and a booking form.
- Before/after slider appears once you add image pairs to `data/real-estate.ts`.
- Review the FAQ answers in `data/real-estate.ts` — they are written to match the published package; adjust anything that does not match how you work.

**4. Regional pages** — `/areas` and five regions: Seacoast, Lakes Region, White Mountains, Manchester/Nashua/Concord, Monadnock (`data/areas.ts`). Each has its own copy, towns, relevant services and starting prices.

**5. Newsletter welcome email** (`lib/welcome-email.ts`) — new subscribers get a branded thank-you with the latest work and three prints. Turn off with `NEWSLETTER_WELCOME=off`.

**6. Faster contact page** — now served instantly from the CDN; the service and photo in the link are read in the browser.

**7. Print shop**
- Curated sets (`data/sets.ts`): Granite & Water, Old Hill, Maine Coast, Adirondack Autumn, Moon Studies — on the shop page and on each member print's page.
- Complete-the-set discount: 10% off every piece when the whole set is ordered, in any sizes and finishes. Shown in the bag and checkout summary, charged by the server. The bag nudges customers who are one or two prints short.
- Gift certificates page at `/gift-cards` (also `/gift`) with a "Gift certificate" inquiry type. See `STORE-SETUP.md` for issuing them as Stripe promotion codes.

**Also**: footer links to Real estate, Areas served and Gift certificates; site search finds gift cards, sets and regions; six new tests (`tests/update5.test.ts`).

## Update 4 (included)

**Search and sharing**
- Home page title now includes the brand ("Morse Media | Fine Art Photography & Creative Services in New Hampshire").
- Every photo has a 1200 × 630 JPG share image in `public/images/og/`, so links posted to Facebook, LinkedIn, iMessage and Slack show a proper preview (WebP previews often fail).
- Business schema now describes Morse Media as a New Hampshire professional service (area served, services offered) plus a WebSite entry.
- Service pages: longer search descriptions that include the starting price, and the starting prices are now in the structured data.
- Photo story pages: fuller descriptions, thumbnail and license info in the structured data.
- Apple touch icon and a 192 px app icon for phones.
- Product page images now really render at quality 90 (Next 16 ignored the setting unless it was listed in `next.config.ts`).
- New short links: `/gallery` → Photography, `/pricing` → Services packages.

**Phones**
- Home page is about a third shorter on phones: autumn photos, collections, featured prints and the four services now sit two across.
- Shop and collection print grids are two across on phones.
- Small uppercase links have larger tap areas; hero text has a soft shadow so it stays readable over bright skies.

**Turning visitors into clients**
- Each service page lists its starting packages with what is included and a direct "Ask about this package" link.
- Photo story pages offer separate "Ask about a print" and "License this image" buttons.

**Spam protection** (`lib/spam.ts`)
- Forms submitted within 2.5 seconds of loading, or messages stuffed with links, are quietly ignored.
- Each visitor can send up to 5 messages and 5 sign-ups per 10 minutes.

**Housekeeping**
- Removed outdated notes: `START-HERE.md`, `WINDOWS-START-HERE.md`, `SERVICES-UPDATE.md`, `QUALITY-CHECK.md`, `ORIGINAL-PHOTOS.md`.
- New tests in `tests/seo.test.ts` (share images exist, starting prices parse).

## Still to do
1. Real testimonials and 2–3 case studies in `data/proof.ts` (never invent quotes).
2. Google Search Console: submit `https://www.morsemedia.co/sitemap.xml`; set up a Google Business Profile.
3. Print store: Stripe, Prodigi, full-resolution print masters, a test order (see `STORE-SETUP.md`).
4. Larger exports of the four autumn photos (currently 750 px wide).
