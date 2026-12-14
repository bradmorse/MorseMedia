// The four photo and video services, plus small-business websites (Update 9.14). Each entry becomes a page at /services/<slug>
// (real estate uses its own landing page at /real-estate).
// `type` must match one of the project types in data/inquiries.ts so the contact form pre-selects it.
// `seoTitle` stays under ~46 characters (" | Morse Media" is added) and `seoDescription` under ~155.

export type ServicePage = {
  slug: 'photography' | 'video-production' | 'real-estate' | 'monthly-content' | 'websites';
  name: string;
  type: string;
  intro: string;
  copy: string;
  deliverables: string[];
  steps: string[];
  faq: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  faqs?: { question: string; answer: string }[];
  /** Update 9.11: a longer, local section under the packages, written for the search the page targets. */
  localCopy?: { heading: string; paragraphs: string[] };
  /** Update 9.11: slugs from data/guides.ts shown as "Guides" on the page. */
  guides?: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: 'photography',
    name: 'Brand & Commercial Photography',
    type: 'Photography',
    intro: 'Commercial, brand, headshot, product and event photography for Nashville businesses.',
    copy: 'Build an image library your website, ads and social channels can draw on for months. Every session is planned around your brand, the story you want to tell and the places the photos need to work — in your space, on location or out around the city.',
    deliverables: ['Brand, lifestyle and workplace photography', 'Headshots and team portraits', 'Product, menu and interior photography', 'Event and conference coverage', 'Edited web, social and print exports'],
    steps: ['Define the audience, usage and shot list.', 'Plan the location, light and production schedule.', 'Photograph, edit and deliver the agreed image selection.'],
    faq: 'Have a location, approximate image count and intended usage in mind? Include those in your inquiry so the shoot can be scoped accurately.',
    seoTitle: 'Commercial & Brand Photographer in Nashville',
    seoDescription: 'Commercial and brand photography in Nashville: headshots, product, workplace and event photos for businesses. Sessions from $950, headshots from $450.',
    h1: 'Commercial & brand photography in Nashville',
    faqs: [
      { question: 'How much does brand photography cost in Nashville?', answer: 'Brand sessions start at $950 for up to three hours on location with 25 edited images. Headshots and team portraits start at $450 for up to eight people, and event photography starts at $600 for two hours. Every quote is confirmed in writing before the shoot.' },
      { question: 'Can you photograph headshots at our office?', answer: 'Yes. A portable studio or natural-light setup comes to your office anywhere in the Nashville area, so the whole team can be photographed in about two hours with one consistent look.' },
      { question: 'How soon will we get the photos?', answer: 'Brand and event galleries are typically delivered within five business days. Event coverage includes a few selects within 24 hours so you can post while the event is still fresh.' },
      { question: 'Can we use the photos in ads and print?', answer: 'Yes. Business-use licensing for your website, social media, email, digital ads and printed marketing is included with every package.' },
      { question: 'Do you photograph businesses outside Nashville?', answer: 'Yes. Sessions happen across Middle Tennessee, including Franklin, Brentwood, Murfreesboro, Hendersonville, Mt. Juliet and Lebanon. Travel farther out is confirmed with the quote.' },
    ],
    localCopy: {
      heading: 'Brand photography for Nashville businesses.',
      paragraphs: [
        'Stock photos make a business look like every other business. Real photos of your space, your team and your work are what make people trust you before they ever walk in. Morse Media is the studio of Nashville photographer Bradley Morse, and every session is planned around where the images will be used: the website, social media, ads, menus, proposals or print.',
        'Clients include restaurants and cafés, salons and studios, medical and professional practices, makers and retailers, and offices that need consistent headshots for a growing team. Sessions happen in your space, on location or around the city, from downtown and the Gulch to East Nashville, Franklin and Cool Springs.',
        'You talk directly with the photographer from the first call to delivery. The shot list, timing and locations are agreed in advance, so the session runs smoothly and you get a library of images you can use for months.',
      ],
    },
    guides: ['brand-photography-cost-nashville', 'event-photography-nashville', 'headshot-session-guide', 'nashville-photo-spots'],
  },
  {
    slug: 'video-production',
    name: 'Video Production & Editing',
    type: 'Video production',
    intro: 'Cinematic brand films, social video and event recaps with a clear story.',
    copy: 'From the first concept to the final cut, Morse Media handles planning, filming, editing, color and sound. Projects can start with new footage or with material you already have, and every piece is delivered in the shapes you need — widescreen for the website, vertical for Reels, TikTok and Shorts.',
    deliverables: ['Brand films and commercials', 'Short-form vertical video for social', 'Interview and testimonial videos', 'Event recaps and highlight reels', 'Color grading, captions and audio cleanup'],
    steps: ['Agree the message, audience, runtime and formats.', 'Build a shot plan and film or organize supplied footage.', 'Edit, review and deliver platform-ready versions.'],
    faq: 'Share your target runtime, deadline, where the video will be shown and whether filming is needed. A reference video you like is the fastest way to agree on tone.',
    seoTitle: 'Video Production in Nashville, TN',
    seoDescription: 'Video production in Nashville: brand films, commercials, social video and event recaps, planned, filmed and edited by one studio. Short-form from $1,800.',
    h1: 'Video production & editing in Nashville',
    faqs: [
      { question: 'How much does a brand video cost in Nashville?', answer: 'Short-form videos start at $1,800 for a half-day of filming and a 30–90 second edit with vertical cuts. Full brand films and commercials start at $3,500, and event highlight films start at $1,200.' },
      { question: 'Do you deliver vertical video for Reels and TikTok?', answer: 'Yes. Projects can include vertical cuts sized for Instagram Reels, TikTok and YouTube Shorts alongside the widescreen master for your website.' },
      { question: 'Can you edit footage we already have?', answer: 'Yes. Projects can start with your existing footage. Editing, color, sound and captions are quoted on the amount of material and the final runtime.' },
      { question: 'How long does a video project take?', answer: 'Timelines are agreed in the quote — usually one to two weeks from filming to final delivery, depending on revisions.' },
      { question: 'Do you film outside Nashville?', answer: 'Yes. Shoots happen across Middle Tennessee, including Franklin, Brentwood, Murfreesboro, Hendersonville, Mt. Juliet and Lebanon. Travel farther out is confirmed with the quote.' },
      { question: 'Do we need a permit to film in Nashville?', answer: 'Filming on public property, such as parks, streets and city facilities, needs a film permit from the city, and Metro Parks requires its own permit in parks. Shoots inside your own space usually just need the owner’s permission. Locations and any permits are worked out during planning.' },
    ],
    localCopy: {
      heading: 'A Nashville video production studio, start to finish.',
      paragraphs: [
        'Morse Media is a small video production studio in Nashville run by videographer and filmmaker Bradley Morse. You work directly with the person planning, filming and editing your video, from the first call to the final cut, without layers of account managers in between.',
        'Projects range from one-minute brand films, commercials and recruiting videos to client testimonials, event recaps and a steady stream of vertical clips for Instagram, TikTok and YouTube Shorts. Every project starts with the message and the audience, then the runtime and the formats, so the shoot is planned around what the video has to do.',
        'Shoots happen across Middle Tennessee: offices and venues downtown and in Midtown, restaurants and shops in East Nashville, practices in Franklin and Cool Springs, and businesses in Murfreesboro, Hendersonville and Mt. Juliet. Footage you already have can be edited too, and every project is delivered in the shapes you need: widescreen for the website, vertical for social and square where it helps.',
      ],
    },
    guides: ['video-production-cost-nashville', 'hiring-a-video-production-company-nashville', 'event-videography-nashville', 'short-form-video-for-local-business'],
  },
  {
    slug: 'real-estate',
    name: 'Real Estate Photography & Video',
    type: 'Real estate photo & video',
    intro: 'Listing photos and walkthrough video that help Middle Tennessee homes stand out.',
    copy: 'Bright, true-to-life interiors, clean exteriors and an optional cinematic walkthrough — all captured in one visit and delivered ready for the MLS, listing sites and social media.',
    deliverables: ['Interior and exterior listing photography', 'Cinematic walkthrough video with vertical cuts', 'Twilight and detail images', 'MLS-ready and full-resolution web files'],
    steps: ['Send the property address, size and listing date.', 'Confirm the package, add-ons and shoot time.', 'Shoot in one visit; photos arrive within 48 hours.'],
    faq: 'Please include the property address or area, approximate square footage and requested shoot date. Mention if you want video so the visit can be scheduled for both.',
    seoTitle: 'Nashville Real Estate Photography & Video',
    seoDescription: 'Listing photos and walkthrough video for Nashville and Middle Tennessee agents. MLS-ready files in 48 hours. Listings from $275, photo + video from $650.',
    h1: 'Nashville listing photos that earn the showing',
  },
  {
    slug: 'monthly-content',
    name: 'Monthly Photo & Video Content',
    type: 'Monthly photo & video content',
    intro: 'A steady supply of fresh photos and short videos, shot every month.',
    copy: 'One planned shoot a month keeps your feeds, website and ads stocked with real, current images of your business — no stock photos and no scrambling for something to post. You get organized, platform-ready files to publish on your own schedule.',
    deliverables: ['A monthly half-day shoot planned around what is coming up', 'Edited photos sized for every platform', 'Short-form vertical videos', 'A shared library organized by month and theme'],
    steps: ['Review your channels, calendar and priorities.', 'Plan each shoot around launches, events and seasons.', 'Shoot, edit and deliver a fresh batch every month.'],
    faq: 'Tell us which platforms you post on, how often, and what is coming up in the next three months. A three-month minimum keeps the plan consistent.',
    seoTitle: 'Monthly Photo & Video Content in Nashville',
    seoDescription: 'A planned shoot every month for Nashville businesses: 30+ edited photos and four vertical videos for social, web and ads. From $1,400 a month.',
    h1: 'Monthly photo & video content in Nashville',
    faqs: [
      { question: 'What is included each month?', answer: 'One planned half-day shoot, 30+ edited photos and four short-form vertical videos, delivered in sizes for every platform you use.' },
      { question: 'Is there a minimum commitment?', answer: 'Yes, three months. That leaves time to plan shoots around launches, events and seasons and to build a consistent library.' },
      { question: 'Do you post the content for us?', answer: 'You get organized, platform-ready files to publish on your own schedule or hand to whoever manages your accounts.' },
      { question: 'How much does monthly content cost?', answer: 'Monthly photo and video content starts at $1,400 per month. The final price depends on the number of locations and deliverables.' },
    ],
    localCopy: {
      heading: 'Fresh content for Nashville businesses, every month.',
      paragraphs: [
        'Most small businesses know they should post more, but there is never time to plan, shoot and edit. A monthly shoot solves that: each month is planned around what is coming up, such as a new menu, a seasonal product, an event or a hiring push, and you get a fresh batch of real photos and short vertical videos ready to post.',
        'It works especially well for restaurants, cafés, salons, gyms, shops and service businesses around Nashville that post every week and want their feeds to look like the business actually looks today.',
      ],
    },
    guides: ['short-form-video-for-local-business', 'video-production-cost-nashville'],
  },
  {
    slug: 'websites',
    name: 'Small Business Websites',
    type: 'Website',
    intro: 'Fast, mobile-friendly websites for small businesses, with real photos and the local search basics done right.',
    copy: 'A website should answer the questions customers ask before they call: what you do, what it costs, when you are open and where to find you. Morse Media plans, writes, photographs and builds the site, so the words, the pictures and the layout all come from one person and are finished together.',
    deliverables: ['One-page and multi-page business websites', 'Mobile-friendly layouts with tap-to-call and maps', 'Services, menu, product and price pages', 'Contact, quote and appointment request forms', 'Local search basics: titles, descriptions and business details', 'Photography of your space, team and work'],
    steps: ['Talk through what customers need to find and what you want them to do.', 'See a homepage idea first, then agree the pages, copy and photos.', 'Build, review together and launch on your own domain.'],
    faq: 'Send your business name, your current site or Facebook page if you have one, and what you want the site to do: more calls, more bookings, fewer repeat questions. A free homepage idea comes back before any commitment.',
    seoTitle: 'Small Business Website Design in Nashville',
    seoDescription: 'Small business websites from a Nashville photographer: mobile-friendly, real photos, tap-to-call and local search basics. Starter sites from $950.',
    h1: 'Small business websites, built in Nashville',
    faqs: [
      { question: 'How much does a small business website cost?', answer: 'A one-page starter site starts at $950. A business website with up to six pages starts at $1,800, and a website with a half-day photo shoot included starts at $2,600. Every quote is confirmed in writing before work begins.' },
      { question: 'Can I see a design before I commit?', answer: 'Yes. Most projects start with a free homepage idea built around your business, so you can see the direction before agreeing to anything.' },
      { question: 'Do you take the photos too?', answer: 'Yes. Photography is what Morse Media does every day. The Website + Photos package includes a half-day shoot, and the photos are yours to use on social media and in print as well.' },
      { question: 'How long does it take?', answer: 'A starter site is usually live in about two weeks. Larger sites take three to five weeks, depending on how many pages there are and how quickly content and feedback come together.' },
      { question: 'Who owns the website and the domain?', answer: 'You do. The domain and hosting accounts are set up in your name, and you pay the provider directly. A Website Care Plan from $75 a month covers updates and small changes if you would rather not touch it yourself.' },
      { question: 'Do you work with businesses outside Nashville?', answer: 'Yes. Websites can be planned and built remotely for businesses anywhere. Photo shoots are easiest across Middle Tennessee and southern Kentucky, and travel farther out is quoted up front.' },
    ],
    localCopy: {
      heading: 'Websites for small businesses that are better in person than online.',
      paragraphs: [
        'Plenty of good local businesses still send customers to a Facebook page, a free template with a banner across the top, or a domain that stopped loading years ago. Shops, repair businesses, antique malls, restaurants and trades often have hundreds of great reviews, but when someone searches for them, there is no real website to visit.',
        'Morse Media builds simple, fast websites for exactly those businesses. Each site is planned around the questions customers ask most, written in plain language, and filled with real photos of the place and the work instead of stock images. Every page is built to load quickly on a phone, with the phone number one tap away.',
        'The basics that help people find you are included: clear page titles and descriptions, your name, address and phone number on every page, and a link-up with your Google Business Profile. You talk directly with the person designing, writing and building your site from the first call to launch.',
      ],
    },
    guides: ['brand-photography-cost-nashville'],
  },
];

export function servicePath(slug: string) {
  return slug === 'real-estate' ? '/real-estate' : `/services/${slug}`;
}
