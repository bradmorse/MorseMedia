// Update 9.15: landing pages for the kinds of photography people search for, at /services/photography/<slug>.
// Search Console (Sept–Dec 2026) showed "brand photographer nashville" (position ~68), "nashville branding
// photographer" and "nashville corporate event photographer" landing on the general photography page; headshots
// had a guide but no page of their own. Each page below answers one of those searches directly.
// Prices come from the packages in data/proof.ts (named in `packages`). Never add clients, results or quotes that
// are not real.

export type PhotoType = {
  slug: 'brand-photography' | 'headshots' | 'event-photography';
  /** Short name used in links and breadcrumbs. */
  name: string;
  /** <title> before " | Morse Media": keep it under ~46 characters. */
  seoTitle: string;
  /** Meta description, under ~155 characters. */
  seoDescription: string;
  h1: string;
  lead: string;
  intro: string[];
  uses: { heading: string; items: { title: string; text: string }[] };
  approach: { heading: string; paragraphs: string[] };
  deliverables: string[];
  /** Package names from data/proof.ts shown on the page, main package first. */
  packages: string[];
  faqs: { question: string; answer: string }[];
  /** Guide slugs from data/guides.ts. */
  guides: string[];
  /** Project type pre-selected on the contact form (data/inquiries.ts). */
  inquiry: string;
};

export const photoTypes: PhotoType[] = [
  {
    slug: 'brand-photography',
    name: 'Brand photography',
    seoTitle: 'Brand Photographer in Nashville, TN',
    seoDescription: 'Brand photography in Nashville: a planned library of photos of your people, space, work and product for your website, social and ads. Sessions from $950.',
    h1: 'Brand photography in Nashville',
    lead: 'A planned set of real photos of your people, your space, your work and your product, made to fill your website, social channels and marketing for months.',
    intro: [
      'Customers decide whether they trust a business long before they call it, and most of that decision is made by pictures. A brand session replaces stock images and phone snapshots with a consistent library that looks like your business on its best day, because it is your business.',
      'Nashville photographer Bradley Morse plans each session with you from the first call, photographs it himself and edits every image. The shot list is built from the places the photos will be used, so nothing important is missed and nothing is shot that you will never need.',
    ],
    uses: {
      heading: 'What a brand session covers.',
      items: [
        { title: 'Website and homepage images', text: 'Wide, horizontal frames with room for headlines, plus images for every service and about page, so the whole site feels like one place.' },
        { title: 'Portraits of the owner and team', text: 'Relaxed portraits at work and in your space, more personal than a plain headshot and easy to use in bios, press and posts.' },
        { title: 'The work in progress', text: 'Hands, tools and process: the kitchen line, the chair, the workbench, the consultation. These are the images that explain what you do without words.' },
        { title: 'Products and details', text: 'Products, menu items and the small details customers notice, photographed in your own setting with your brand’s colors and light.' },
        { title: 'Your space', text: 'The storefront, dining room, studio or office, photographed so people know what to expect when they walk in.' },
        { title: 'Social media and ads', text: 'Vertical frames for stories and Reels covers, square crops for the feed, and clean images for paid ads, captured in the same session.' },
      ],
    },
    approach: {
      heading: 'How a brand session is planned.',
      paragraphs: [
        'It begins with a planning call about your audience, your brand and where the images will live over the next six to twelve months. That becomes a written shot list and a simple schedule: which rooms and people are needed when, what to tidy or stage beforehand, and whether a second location or an outfit change makes sense.',
        'On the day, the session runs to the plan, with time left for the unplanned moments that often turn out to be the best frames. Most brand sessions happen in the client’s own space, which tells customers the most, and some add a portrait stop in the Gulch, East Nashville, 12 South or another nearby neighborhood. Locations that need a permit for paid shoots are sorted out during planning.',
        'Editing keeps color and tone consistent across the set so the photos look like they belong together. You receive the edited gallery in web, social and print sizes, with business-use licensing for your website, social media, email, ads and printed marketing.',
      ],
    },
    deliverables: ['Planning call and written shot list', 'Up to three hours on location', '25 edited, color-graded images', 'Horizontal, vertical and square crops for web and social', 'Business-use licensing for web, social, ads and print'],
    packages: ['Brand Photography Session', 'Headshots & Team Portraits'],
    faqs: [
      { question: 'How much does brand photography cost in Nashville?', answer: 'Brand photography sessions start at $950 for up to three hours on location, a planning call and shot list, and 25 edited images with business-use licensing. Additional locations, more images or a longer day are quoted in writing before the session.' },
      { question: 'What is the difference between brand photography and headshots?', answer: 'Headshots are one consistent portrait per person for profiles and team pages, starting at $450 for up to eight people. A brand session produces a whole library: people at work, the space, the product and the details, for every part of your marketing.' },
      { question: 'Where does a brand session take place?', answer: 'Usually in your own shop, restaurant, studio or office, because that is what customers want to see. Sessions can add a nearby outdoor location in Nashville or anywhere across Middle Tennessee.' },
      { question: 'How should we prepare for a brand shoot?', answer: 'Tidy and stage the spaces on the shot list, plan an outfit or two that fit your brand, and arrange for the right team members to be available at their scheduled times. The planning call covers all of it so the day runs smoothly.' },
      { question: 'When will we get the photos?', answer: 'The edited gallery is typically delivered within five business days, ready to download in sizes for the web, social media and print.' },
    ],
    guides: ['brand-photography-cost-nashville', 'nashville-photo-spots', 'short-form-video-for-local-business'],
    inquiry: 'Photography',
  },
  {
    slug: 'headshots',
    name: 'Headshots',
    seoTitle: 'Headshots & Team Photos in Nashville',
    seoDescription: 'Professional headshots and team photos in Nashville, taken at your office with a portable studio or on location. Up to 8 people from $450.',
    h1: 'Professional headshots in Nashville',
    lead: 'Headshots and team portraits for LinkedIn, websites and press, photographed at your office with a portable studio or out on location, with one consistent look for everyone.',
    intro: [
      'A headshot is often the first thing a client, recruiter or new colleague sees of you. It should look like you on a good day, fit your field and match the rest of your team when it sits on the same page.',
      'Morse Media brings the setup to you. For a team, a portable studio goes into a conference room or a quiet corner of the office, and people step away from their desks for a few minutes each. For one person, a session can happen in the office, in natural light by a window, or outdoors somewhere that suits your work.',
    ],
    uses: {
      heading: 'Who books headshots.',
      items: [
        { title: 'Teams and whole offices', text: 'Matching portraits for the company website and LinkedIn, photographed in one visit so the team page finally looks consistent.' },
        { title: 'Professionals and practices', text: 'Attorneys, financial advisors, physicians, dentists, therapists and agents who need a credible, current photo for listings and directories.' },
        { title: 'Real estate agents', text: 'An approachable portrait for signs, listing sites, business cards and social media, updated as often as your brokerage needs.' },
        { title: 'Speakers and authors', text: 'Portraits for event programs, book jackets, podcast pages and press kits, with crops that work in print and online.' },
        { title: 'Founders and job seekers', text: 'A polished LinkedIn photo, or a set of looks for a personal brand, in a session sized for one person.' },
        { title: 'New hires later on', text: 'The lighting, background and crop are noted the first time, so someone who joins six months later still matches the rest of the team.' },
      ],
    },
    approach: {
      heading: 'How a headshot day works.',
      paragraphs: [
        'Before the day, you choose the look: a clean studio background in a color that suits your brand, or a softer environmental background from your own office. A schedule of short time slots and a dress-code note go out to the team, so everyone knows when to arrive and what to wear.',
        'Each person gets a few minutes of relaxed direction: small adjustments to posture, chin and shoulders, and conversation that brings out a natural expression instead of a forced smile. Up to eight people can be photographed in about two hours, and nobody needs to leave the building.',
        'Afterwards, each person picks a favorite from their proofs. Retouching removes temporary things like stray hairs, lint and blemishes while keeping everyone looking like themselves. You get a high-resolution file for print and a smaller one for websites, email signatures and LinkedIn.',
      ],
    },
    deliverables: ['Portable studio or natural-light setup at your office', 'Up to 8 people in about two hours', 'Online proofs so each person picks a favorite', 'One retouched image per person', 'Print and web sizes, with setup notes for future hires'],
    packages: ['Headshots & Team Portraits', 'Brand Photography Session'],
    faqs: [
      { question: 'How much do headshots cost in Nashville?', answer: 'Headshots and team portraits start at $450 for up to eight people in about two hours at your office or on location, with one retouched image per person. Larger teams, additional retouched images and extra locations are quoted in writing.' },
      { question: 'Can you come to our office for team headshots?', answer: 'Yes. A portable studio needs about 10 by 12 feet of space and a power outlet, such as a conference room. People are photographed in short slots, so the workday carries on.' },
      { question: 'What should I wear for a headshot?', answer: 'Solid, mid-tone colors such as navy, gray, deep green or burgundy, in clothes that fit well through the shoulders. Avoid busy patterns and thin stripes, and bring a second top or jacket for options.' },
      { question: 'Can you do a single headshot for LinkedIn?', answer: 'Yes. Individual sessions can happen at your office, near a window in natural light or outdoors. A personal brand session with several looks and locations is available if you need more than one portrait.' },
      { question: 'How quickly are headshots delivered?', answer: 'Turnaround is confirmed in the quote. Proofs are usually ready within a few business days, and retouched finals follow soon after each person picks a favorite.' },
    ],
    guides: ['headshot-session-guide', 'brand-photography-cost-nashville', 'nashville-photo-spots'],
    inquiry: 'Headshots & team portraits',
  },
  {
    slug: 'event-photography',
    name: 'Event photography',
    seoTitle: 'Event Photographer in Nashville, TN',
    seoDescription: 'Event photography in Nashville for conferences, corporate events, launches and parties. Selects within 24 hours, full gallery in five days. From $600.',
    h1: 'Event photography in Nashville',
    lead: 'Candid, stage and detail coverage of conferences, corporate events, launches and celebrations, with photos ready for social media the next day.',
    intro: [
      'Event photos do two jobs. They let you share the day while people are still talking about it, and they become the proof that sells the next event to attendees, sponsors and leadership. Coverage is planned around both.',
      'Bradley Morse photographs events across Nashville and Middle Tennessee, from hotel ballrooms and conference centers to rooftops, distilleries, music venues and office parties. Low light and colored stage lighting are planned for, so faces stay natural and the room keeps its atmosphere.',
    ],
    uses: {
      heading: 'Events covered.',
      items: [
        { title: 'Conferences and summits', text: 'Keynotes, panels, breakouts, the expo floor and the networking in between, with sponsor branding captured clearly.' },
        { title: 'Corporate events', text: 'Company meetings, award nights, holiday parties and client appreciation events, photographed discreetly so people stay relaxed.' },
        { title: 'Launches and openings', text: 'Ribbon cuttings, product launches and grand openings, with the moment itself, the crowd and the details that took months to plan.' },
        { title: 'Galas and fundraisers', text: 'Arrivals, honorees, speeches, auctions and the room at its fullest, for donor reports and next year’s invitations.' },
        { title: 'Community and brand events', text: 'Pop-ups, festivals, workshops and meetups, photographed so the people and the energy come through.' },
        { title: 'Group and VIP photos', text: 'Planned groups of your team, board, speakers or award winners, organized quickly so they do not eat into the program.' },
      ],
    },
    approach: {
      heading: 'How event coverage is planned.',
      paragraphs: [
        'A few days before the event, you share the run of show and a list of must-have people and moments: the opening, a keynote, an award, sponsors, a toast. Those become the shot list, together with the essentials every event needs, such as the empty room after setup, arrivals, a full room at its busiest and candid moments throughout.',
        'During the event, coverage moves with the program while staying out of the way of guests and the stage. One contact on your team handles introductions and questions, and anyone who prefers not to be photographed can be pointed out at the start.',
        'Within 24 hours you receive a handful of edited selects to post while the event is fresh. The full gallery of 75 or more edited images follows within five business days, sized for social media, your website, press and print, and organized so it is easy to find the speaker or sponsor you need.',
      ],
    },
    deliverables: ['Shot list built from your run of show', 'Up to two hours of coverage, with longer events quoted', '75+ edited images', 'A few selects within 24 hours for social media', 'Full gallery within five business days, with business-use licensing'],
    packages: ['Event Photography', 'Event Highlight Film'],
    faqs: [
      { question: 'How much does an event photographer cost in Nashville?', answer: 'Event photography starts at $600 for up to two hours of coverage and 75+ edited images, including a few selects within 24 hours. Full-day conferences, a second photographer or same-night delivery are quoted in writing before the event.' },
      { question: 'How soon can we post photos from the event?', answer: 'A few edited selects are delivered within 24 hours so you can post while attendees are still sharing. The full gallery follows within five business days.' },
      { question: 'Can you photograph a full-day conference?', answer: 'Yes. Longer events are quoted by the hours of coverage needed, with priority given to the sessions, speakers and sponsor moments that matter most to you.' },
      { question: 'Can we book video for the same event?', answer: 'Yes. An event highlight film starts at $1,200 for up to three hours of filming and a 60–120 second film. Booking photos and video together means one planning call and a matching look.' },
      { question: 'Do you photograph events outside Nashville?', answer: 'Yes. Events across Middle Tennessee, including Franklin, Brentwood, Cool Springs, Murfreesboro, Hendersonville, Mt. Juliet and Lebanon, are all within the usual service area. Travel farther out is confirmed with the quote.' },
    ],
    guides: ['event-photography-nashville', 'event-videography-nashville', 'headshot-session-guide'],
    inquiry: 'Event coverage',
  },
];

export const photoTypePath = (slug: string) => `/services/photography/${slug}`;

export function getPhotoType(slug: string) {
  return photoTypes.find((type) => type.slug === slug);
}
