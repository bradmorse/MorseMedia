// Update 9.13: landing pages for the kinds of video people search for, at /services/video-production/<slug>.
// Search Console (Sept–Dec 2026) showed searches for corporate, commercial and social media video production in
// Nashville landing on the general video page at positions 70–90; each of these pages answers one of them directly.
// Prices come from the packages in data/proof.ts (named in `packages`). Never add clients, results or quotes that
// are not real.

export type VideoType = {
  slug: 'corporate-video' | 'commercial-video' | 'social-media-video' | 'event-video';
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
  /** Package names from data/proof.ts shown on the page, cheapest first. */
  packages: string[];
  faqs: { question: string; answer: string }[];
  /** Guide slugs from data/guides.ts. */
  guides: string[];
  /** Project type pre-selected on the contact form (data/inquiries.ts). */
  inquiry: string;
};

export const videoTypes: VideoType[] = [
  {
    slug: 'corporate-video',
    name: 'Corporate video',
    seoTitle: 'Corporate Video Production in Nashville',
    seoDescription: 'Corporate video production in Nashville: company overviews, recruiting films, training videos and conference recaps, planned, filmed and edited in house.',
    h1: 'Corporate video production in Nashville',
    lead: 'Company films, recruiting videos, training and internal updates, made by a small Nashville studio that plans, films and edits every project itself.',
    intro: [
      'A corporate video has a job to do: explain what the company does, show candidates what it is like to work there, walk a new hire through a process or carry a message from leadership to the whole team. Morse Media plans each one around that job first, then the audience, the runtime and where it will be watched.',
      'You work directly with filmmaker Bradley Morse from the first call to the final cut. There is no hand-off between a salesperson, a crew and an editor, so what is agreed in planning is what ends up on screen.',
    ],
    uses: {
      heading: 'What companies use it for.',
      items: [
        { title: 'Company overview', text: 'A two- to three-minute film for the website and sales conversations: what you do, who you do it for and the people behind it.' },
        { title: 'Recruiting and culture', text: 'Real employees in their real workplace, talking about the work. Shorter cuts go to job posts, LinkedIn and careers pages.' },
        { title: 'Training and onboarding', text: 'Clear, repeatable walkthroughs of a process, a tool or a site, filmed once and used for every new hire.' },
        { title: 'Leadership and internal updates', text: 'A message from the CEO or a quarterly update that people actually watch, recorded in your office with clean sound and light.' },
        { title: 'Conferences and company events', text: 'Keynotes, panels and a highlight film of the day, with a few clips ready to share before the event is over.' },
        { title: 'Client and customer stories', text: 'Interview-led films in which a customer explains the problem you solved, in their own words.' },
      ],
    },
    approach: {
      heading: 'How a corporate shoot runs.',
      paragraphs: [
        'Planning starts with a short call about the goal, the audience and the deadline, followed by a written brief: the message, the runtime, the interview questions or script, the locations and a shot list. Interviews are lit and recorded with dedicated microphones, and b-roll of the workplace is filmed around your schedule so the office keeps working.',
        'Most corporate projects fit in a half day or a full day of filming in your office, plant, clinic or venue anywhere in the Nashville area, from downtown and Midtown to Franklin, Cool Springs, Brentwood and Murfreesboro. Editing includes color grading, audio cleanup and captions, and you review a full draft before the final version.',
        'Delivery covers the shapes the video needs: a widescreen master for the website and presentations, shorter cutdowns for LinkedIn and job posts, and vertical versions for social media when they help. Footage your team already has can be folded in too.',
      ],
    },
    deliverables: ['Creative brief, interview questions or script', 'Interview lighting and dedicated audio', 'Workplace b-roll filmed around your schedule', 'Color grading, audio cleanup and captions', 'Widescreen master plus cutdowns for LinkedIn, careers pages and social'],
    packages: ['Short-Form Video', 'Commercial & Brand Film', 'Event Highlight Film'],
    faqs: [
      { question: 'How much does a corporate video cost in Nashville?', answer: 'A short corporate piece of 30 to 90 seconds starts at $1,800 with a half day of filming. Interview-led company films and recruiting videos start at $3,500 with up to a full day of filming, and conference highlight films start at $1,200. Every quote is confirmed in writing before the shoot.' },
      { question: 'Can you film at our office without disrupting the workday?', answer: 'Yes. Interviews are scheduled in a quiet room, and workplace footage is filmed around your team’s schedule with a small footprint: no large crew or lighting trucks.' },
      { question: 'Do our employees need to be comfortable on camera?', answer: 'No. Interviews are conversations, not scripted readings. Questions are shared ahead of time, nobody has to memorize anything, and the edit uses the most natural answers.' },
      { question: 'How long does a corporate video take?', answer: 'Usually one to three weeks from filming to final delivery, depending on the length of the film and the number of review rounds. A firm deadline, such as an event or a launch, is planned for from the start.' },
    ],
    guides: ['hiring-a-video-production-company-nashville', 'video-production-cost-nashville', 'event-videography-nashville'],
    inquiry: 'Video production',
  },
  {
    slug: 'commercial-video',
    name: 'Commercial video',
    seoTitle: 'Commercial Video Production in Nashville',
    seoDescription: 'Commercial video production in Nashville: brand films, ads and product videos for web, social and streaming, from concept and script to the final cut.',
    h1: 'Commercial video production in Nashville',
    lead: 'Ads, brand films and product videos built to sell something specific, from the concept and script to a finished cut sized for every place it will run.',
    intro: [
      'A commercial has seconds to earn attention, so the idea matters more than the gear. Every Morse Media commercial starts with one clear message and one action you want the viewer to take, then works backward to the shots, the length and the formats needed to get there.',
      'The same studio handles the concept, filming and edit, so the pacing, music and look are planned together from the start rather than fixed in post.',
    ],
    uses: {
      heading: 'What commercial video covers.',
      items: [
        { title: 'Online and social ads', text: 'Fifteen- to thirty-second spots for Meta, YouTube and TikTok, with the hook in the first seconds and versions to test against each other.' },
        { title: 'Brand films', text: 'A one- to two-minute story about what the business stands for, for the homepage, a launch or a pitch.' },
        { title: 'Product and service videos', text: 'Clear demonstrations of what a product does or how a service works, for product pages, retail screens and sales teams.' },
        { title: 'Promotions and sales events', text: 'Short, fast-turnaround spots for a sale, a seasonal offer or an opening, ready while the promotion is running.' },
        { title: 'Restaurant, retail and hospitality spots', text: 'Food, rooms, products and atmosphere filmed to make people want to come in.' },
      ],
    },
    approach: {
      heading: 'From brief to finished spot.',
      paragraphs: [
        'Each project begins with a creative brief: the audience, the offer, the call to action, where the spot will run and the lengths each placement needs. From there comes a script or storyboard you approve before anything is filmed, plus a plan for talent, locations and props.',
        'Filming is scheduled for the light and the space, whether that is a storefront in East Nashville, a showroom, a restaurant before opening or a location out in the county. Editing adds licensed music, color grading, sound design and on-screen text, and you see a full draft before the final.',
        'Delivery includes every version the campaign needs: a widescreen master, vertical and square cuts for social placements, and shorter lengths for ads. Morse Media has produced commercial and short-form video for regional retailers such as Love’s Bedding & Furniture, so promotions, product features and social-first edits are familiar ground.',
      ],
    },
    deliverables: ['Creative brief, script or storyboard', 'Filming on location or in your space', 'Licensed music, color grading and sound design', 'On-screen text, captions and calls to action', 'Widescreen, vertical and square versions in the lengths each placement needs'],
    packages: ['Short-Form Video', 'Commercial & Brand Film'],
    faqs: [
      { question: 'How much does a commercial cost to produce in Nashville?', answer: 'A short spot or set of social cuts starts at $1,800 with a half day of filming. A full commercial or brand film with a creative brief, storyboard and up to a full day of filming starts at $3,500. Talent, extra locations and ad-buy media are quoted separately when needed.' },
      { question: 'Can you make versions for different ad platforms?', answer: 'Yes. Commercials are planned so one shoot covers a widescreen master plus vertical and square cuts in the lengths each platform needs, such as 6, 15 and 30 seconds.' },
      { question: 'Do you write the script?', answer: 'Yes, if you want. The script or storyboard is written from the creative brief and approved by you before filming. You can also bring your own script or agency concept.' },
      { question: 'Who owns the finished commercial?', answer: 'Business-use rights for your website, social media and paid advertising are included. Broadcast or extended licensing for music and talent is confirmed in the quote when a spot will run on TV or streaming.' },
    ],
    guides: ['video-production-cost-nashville', 'short-form-video-for-local-business', 'hiring-a-video-production-company-nashville'],
    inquiry: 'Video production',
  },
  {
    slug: 'social-media-video',
    name: 'Social media video',
    seoTitle: 'Social Media Video Production in Nashville',
    seoDescription: 'Social media video production in Nashville: vertical Reels, TikToks and Shorts for local businesses, filmed in batches or every month. From $1,800.',
    h1: 'Social media video production in Nashville',
    lead: 'Vertical video for Instagram Reels, TikTok and YouTube Shorts that looks like your business and keeps your feeds moving without filming every week yourself.',
    intro: [
      'Short vertical video is where most local customers now discover a business, but it is hard to keep up with while running one. Morse Media films social video in planned batches: one shoot produces a set of edited clips you can post over the following weeks.',
      'Every clip is shot vertical from the start, not cropped from a widescreen frame, with captions for people watching on mute and a hook in the first seconds.',
    ],
    uses: {
      heading: 'What gets filmed.',
      items: [
        { title: 'Behind the scenes', text: 'How the work gets made: the kitchen, the workshop, the chair, the warehouse. It is the content people most often stop for.' },
        { title: 'Products and menus', text: 'New arrivals, seasonal items and best sellers shown up close, in a few seconds each.' },
        { title: 'Meet the team', text: 'Short introductions to the people customers will actually deal with.' },
        { title: 'Tips and answers', text: 'Quick answers to the questions customers ask most, filmed as a series.' },
        { title: 'Events and launches', text: 'Openings, sales, pop-ups and community events, with clips ready the same week.' },
        { title: 'Before and after', text: 'A transformation shown in a few seconds: a haircut, a detail job, a renovated room or a plated dish coming together.' },
      ],
    },
    approach: {
      heading: 'Batches, not one-offs.',
      paragraphs: [
        'A social shoot starts with a short content plan: the topics, the hooks and how many clips you need for the next month. Filming happens in one half-day visit to your shop, restaurant, studio or office, capturing enough for a set of clips rather than a single video.',
        'Each clip is edited for the platform with captions, music, cuts timed to hold attention and your brand’s look. You get organized, ready-to-post files to publish on your own schedule or hand to whoever runs your accounts.',
        'For a steady flow, the monthly plan repeats the shoot every month around what is coming up, such as a new menu, a product launch or a busy season, together with fresh photos for the feed.',
      ],
    },
    deliverables: ['Content plan with topics and hooks', 'Half-day shoot filmed vertical from the start', 'Edited clips with captions, music and branding', 'Ready-to-post files for Reels, TikTok and Shorts', 'Optional monthly shoots with photos included'],
    packages: ['Short-Form Video', 'Monthly Photo & Video'],
    faqs: [
      { question: 'How much does social media video cost?', answer: 'A single shoot producing a short-form piece or a set of social cuts starts at $1,800. Monthly photo and video content, with one planned shoot, 30+ edited photos and four vertical videos every month, starts at $1,400 per month with a three-month minimum.' },
      { question: 'Do you post the videos for us?', answer: 'No. You get finished, captioned files ready to post, organized so you or whoever manages your accounts can schedule them.' },
      { question: 'How many videos come from one shoot?', answer: 'It depends on the plan. A half-day shoot is usually built to produce a set of clips rather than one video, and the exact number is agreed in the content plan and the quote.' },
      { question: 'Can you film at our business during opening hours?', answer: 'Yes. Shoots use a small, quiet setup, and busier moments are often the best footage. Anything that needs an empty room is filmed before opening or after close.' },
      { question: 'What makes a short-form video work?', answer: 'A clear hook in the first two seconds, one idea per clip, captions for people watching without sound and real footage of your business rather than stock. Consistency matters more than any single clip, which is why shoots are planned as a set.' },
    ],
    guides: ['short-form-video-for-local-business', 'nashville-video-locations', 'video-production-cost-nashville'],
    inquiry: 'Monthly photo & video content',
  },
  // Update 9.15: "event video production services in nashville" had 23 impressions at position ~69 on the general page.
  {
    slug: 'event-video',
    name: 'Event video',
    seoTitle: 'Event Video Production in Nashville',
    seoDescription: 'Event video production in Nashville: highlight films, keynote recordings and social clips for conferences, launches and galas. Highlight films from $1,200.',
    h1: 'Event video production in Nashville',
    lead: 'Highlight films, session recordings and same-week social clips for conferences, corporate events, launches and galas across Middle Tennessee.',
    intro: [
      'An event lasts a few hours, but the video of it keeps working for a year: on the event page, in sponsor reports, in the email that sells next year’s tickets and in the clips your team shares the following week. Coverage is planned around those uses, not just around the clock.',
      'Bradley Morse plans the shoot with you, films it and edits it, so the moments you named in planning are the ones that make the final cut. When photos are needed too, both can be booked from the same studio with one planning call.',
    ],
    uses: {
      heading: 'What event video covers.',
      items: [
        { title: 'Highlight films', text: 'One to two minutes that capture the feel of the day, cut to music for the website, sponsors and next year’s promotion.' },
        { title: 'Keynotes and sessions', text: 'Talks and panels recorded with clean audio, for attendees who missed them or for a members-only library.' },
        { title: 'Same-week social clips', text: 'Vertical cuts for Reels, TikTok and LinkedIn, ready while attendees are still posting about the event.' },
        { title: 'Guest and speaker interviews', text: 'Short, quiet-corner interviews in which guests say in a sentence why they came. They make highlight films far stronger.' },
        { title: 'Sponsor and partner pieces', text: 'Short clips featuring each sponsor’s booth, signage or remarks, for the recap report you owe them.' },
        { title: 'Launches and celebrations', text: 'Product launches, openings, galas, award nights and company parties, filmed discreetly so guests forget the camera.' },
      ],
    },
    approach: {
      heading: 'From run of show to finished film.',
      paragraphs: [
        'Planning starts with the run of show and the moments that cannot be missed: the opening, a keynote, an award, a reveal or a toast. From there comes a shot plan, a list of people who matter most on camera, any branding that has to appear and a request to the venue’s AV team for a soundboard feed if speeches belong in the edit.',
        'On the day, filming follows the program with a small footprint, from load-in and the empty room to the busiest moments and the last guests leaving. Nashville venues vary widely, from hotel ballrooms and conference centers to rooftops, distilleries, barns outside town and music rooms under colored stage light, and each is planned for in advance.',
        'Editing includes licensed music, color grading and audio cleanup. The highlight film is delivered within seven business days with a vertical cut for social media, and longer session recordings are delivered on the schedule set out in the quote.',
      ],
    },
    deliverables: ['Shot plan built from your run of show', 'Up to three hours of filming, with longer events quoted', 'A 60–120 second highlight film', 'Vertical cut for Reels, TikTok and Shorts', 'Licensed music, color grading and audio cleanup'],
    packages: ['Event Highlight Film', 'Short-Form Video', 'Commercial & Brand Film'],
    faqs: [
      { question: 'How much does event video production cost in Nashville?', answer: 'Event highlight films start at $1,200 for up to three hours of filming, a 60–120 second film and a vertical cut for social media. A planned promo or recap with interviews and more filming starts at $1,800, and full-day conferences, extra camera operators or session recordings are quoted in writing.' },
      { question: 'How long should an event highlight video be?', answer: 'Most highlight films work best at 60–120 seconds, with a separate 15–45 second vertical cut for social media. Full recordings of talks are a separate deliverable when you need them.' },
      { question: 'How soon is the event video ready?', answer: 'Highlight films are delivered within seven business days, so you can share them while people still remember the event. Longer recordings follow the schedule in the quote.' },
      { question: 'Can you record our keynote speakers with good audio?', answer: 'Yes. The best audio comes from the venue’s soundboard, so a feed is arranged with the AV team before the event, with a backup recorder on the camera.' },
      { question: 'Can you photograph the event as well?', answer: 'Yes. Event photography starts at $600 for up to two hours, with a few selects within 24 hours. With both booked from one studio, the photographer and the camera stay out of each other’s shots and the gallery matches the film.' },
    ],
    guides: ['event-videography-nashville', 'event-photography-nashville', 'video-production-cost-nashville'],
    inquiry: 'Event coverage',
  },
];

export const videoTypePath = (slug: string) => `/services/video-production/${slug}`;

export function getVideoType(slug: string) {
  return videoTypes.find((type) => type.slug === slug);
}
