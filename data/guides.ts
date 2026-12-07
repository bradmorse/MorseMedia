// Guides at /guides: practical articles that answer what people search for before they hire a photographer
// or videographer in Nashville. They are linked quietly (footer and the /guides index), not from the main
// navigation, and each one points to the matching service page. Links inside text use [words](/path).
// Facts that can change (permit fees, policies) carry the month they were checked; recheck before editing.

export type GuideImage = { src: string; alt: string; width: number; height: number; caption?: string };

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  /** Shown after the paragraphs and list. */
  image?: GuideImage;
};

export type Guide = {
  slug: string;
  /** <title> and Article headline. */
  title: string;
  h1: string;
  description: string;
  eyebrow: string;
  lead: string;
  published: string;
  updated: string;
  topic: 'Real estate' | 'Video' | 'Photography' | 'Nashville';
  image?: GuideImage;
  sections: GuideSection[];
  faqs?: { question: string; answer: string }[];
  /** Where a reader goes next. */
  cta: { heading: string; text: string; href: string; label: string; secondary?: { href: string; label: string } };
  related: string[];
  /** Sources for figures and rules quoted in the text. */
  sources?: { label: string; url: string }[];
};

const nashvilleSkyline: GuideImage = {
  src: '/images/photos/nashville-skyline-from-the-bridge.webp',
  alt: 'The downtown Nashville skyline at sunset across the Cumberland River, framed by the steel truss of the pedestrian bridge',
  width: 2048,
  height: 1365,
  caption: 'Downtown from the John Seigenthaler Pedestrian Bridge, just after sunset.',
};

const parthenon: GuideImage = {
  src: '/images/photos/parthenon-in-autumn.webp',
  alt: 'The Parthenon in Centennial Park framed by orange autumn leaves and a tree trunk',
  width: 2048,
  height: 1365,
  caption: 'The Parthenon in Centennial Park, framed by fall color in late November.',
};

const listingKitchen: GuideImage = {
  src: '/images/real-estate/barn-home/17-kitchen.webp',
  alt: 'A bright kitchen with an island, white cabinets and windows balanced against the interior light',
  width: 2048,
  height: 1365,
  caption: 'From a Morse Media listing shoot: window and interior exposures blended so both read naturally.',
};

const listingPool: GuideImage = {
  src: '/images/real-estate/barn-home/06-exterior-back-pool.webp',
  alt: 'The back of a barn-style home with a pool and patio under a blue sky',
  width: 2048,
  height: 1365,
  caption: 'Exteriors are planned around where the sun sits, which is also what decides whether twilight is worth adding.',
};

const tourPoster: GuideImage = {
  src: '/images/real-estate/barn-home/tour-poster-v2.webp',
  alt: 'Opening frame of a listing walkthrough video for a barn-style home',
  width: 1920,
  height: 1080,
  caption: 'The opening frame of a 60–90 second listing walkthrough, filmed in the same visit as the photos.',
};

const farmhouseFront: GuideImage = {
  src: '/images/real-estate/farmhouse-barn/01-exterior-front.webp',
  alt: 'The front of a farmhouse with a red-leaf tree in the yard',
  width: 2048,
  height: 1365,
  caption: 'A daytime front exterior. Twilight is an add-on, not a replacement for a strong daytime set.',
};

export const guides: Guide[] = [
  {
    slug: 'nashville-photo-spots',
    title: 'Best Photo Spots in Nashville (and Which Need a Permit)',
    h1: 'The best photo spots in Nashville, from a local photographer.',
    description: 'Where to take photos in Nashville: the pedestrian bridge, Centennial Park, the Gulch, Cheekwood and more, with the best time of day for each and which spots need a permit for a paid shoot.',
    eyebrow: 'Nashville',
    lead: 'The places I keep coming back to for portraits, brand shoots and just walking around with a camera, with the light that suits each one and the rules for professional sessions.',
    published: '2026-12-07',
    updated: '2026-12-07',
    topic: 'Nashville',
    image: nashvilleSkyline,
    sections: [
      {
        heading: 'John Seigenthaler Pedestrian Bridge',
        paragraphs: [
          'The old Shelby Street truss bridge is the classic skyline view. From the middle of the bridge you get downtown across the Cumberland River, with the steel trusses as a frame, and the walkway is wide enough to set up without blocking people.',
          'Go for the last half hour before sunset and the blue half hour after it, when the buildings light up and the sky still has color. Weekday evenings are calmer than weekends. The East Bank end is easiest for parking, near the stadium lots and Cumberland Park.',
          'It is public right-of-way, so casual photos are fine. Organized video shoots on public property need a film permit from the city (see the permit section below).',
        ],
        image: nashvilleSkyline,
      },
      {
        heading: 'Centennial Park and the Parthenon',
        paragraphs: [
          'The full-scale Parthenon replica gives you columns, stone steps and big open lawns, and Lake Watauga and the sunken garden add softer backdrops within a few minutes’ walk.',
          'The building faces roughly east and west, so morning light hits one end and late afternoon light the other. In fall the trees along the paths turn orange, and shooting through leaves, as in the photo below, makes the building feel less like a postcard.',
          'Centennial Park is a Metro park, so paid sessions need a Metro Parks photography permit.',
        ],
        image: parthenon,
      },
      {
        heading: 'The Gulch',
        paragraphs: [
          'Murals, glass, brick and clean sidewalks in a few blocks. The What Lifts You wings mural is the famous one and usually has a line; the side streets have quieter walls that read just as well in a portrait or a brand shoot.',
          'Early morning is the time to go, before shops open and crowds arrive. The tall buildings put most sidewalks in open shade by mid-morning, which is flattering for faces.',
        ],
      },
      {
        heading: 'Cheekwood Estate & Gardens',
        paragraphs: [
          'Formal gardens, the Georgian-style mansion, fountains and seasonal displays. It is one of the most polished backdrops in town, and the gardens change enough through the year that spring and fall sessions look completely different.',
          'Cheekwood is private and treats posed portrait sessions as bookings: they go through its Special Events Office, at least three days ahead, with a session fee. It is closed on Mondays and doesn’t allow portrait sessions during special ticketed events. Personal photos during a regular visit are fine.',
        ],
      },
      {
        heading: 'Bicentennial Capitol Mall State Park',
        paragraphs: [
          'Long lawns, the Court of Three Stars, granite walls and the Capitol up on the hill. It works well for clean, architectural portraits and is right next to the Farmers’ Market, which helps with parking.',
          'This one is a state park rather than a Metro park, so check with the park office about paid sessions before you plan a shoot there.',
        ],
      },
      {
        heading: 'More spots worth a look',
        list: [
          'Shelby Bottoms Greenway: open fields, boardwalks and tall grass in East Nashville, best at golden hour.',
          'Cumberland Park on the East Bank: skyline views across the river, without needing the bridge.',
          'Marathon Village: old brick factory buildings with an industrial, textured look.',
          'Radnor Lake: wooded trails and water for nature portraits. It is a protected natural area, so stay on the trails and leave the drone at home.',
          'Belmont University and Vanderbilt: brick, columns and big trees. Campuses set their own rules for professional shoots, so ask first.',
        ],
      },
      {
        heading: 'Permits for paid shoots',
        paragraphs: [
          'If someone is being paid for the photos, the location probably has rules. As of December 2026:',
        ],
        list: [
          'Metro Parks (Centennial Park, Shelby Bottoms, Cumberland Park and other city parks): photography needs a permit. The posted fees are $125 a day for Davidson County residents, $150 a day for non-residents, and $250 for a resident annual permit that covers all Metro parks.',
          'Drones: Metro Parks doesn’t permit drones outside its designated flying fields, for any purpose.',
          'Video on public property: a film permit from the Mayor’s Office of Film and Special Events is required for productions on public property, including parks, streets and city facilities, and Metro Parks requires its own permit on top of that.',
          'Cheekwood: portrait sessions are booked through Cheekwood’s Special Events Office with a session fee; walk-up sessions aren’t accepted.',
        ],
      },
      {
        heading: 'Planning the light',
        paragraphs: [
          'In Nashville the sun sets around 4:30 pm in December and after 8 pm in late June, so a “golden hour” shoot moves a lot through the year. For people, open shade or the hour before sunset is the most flattering. For the skyline, the twenty minutes after sunset are hard to beat.',
          'Summer afternoons are hot and humid, and pop-up storms are common. Plan an early-morning or evening session and keep a backup date.',
        ],
      },
    ],
    faqs: [
      { question: 'Do I need a permit to take photos in Centennial Park?', answer: 'Personal photos are fine. Professional photography in Metro parks, including Centennial Park, needs a Metro Parks permit. As of December 2026 the posted fee is $125 a day for Davidson County residents and $150 for non-residents.' },
      { question: 'Where is the best skyline view in Nashville?', answer: 'The John Seigenthaler Pedestrian Bridge is the classic view, looking across the Cumberland River at downtown. Cumberland Park on the East Bank gives a similar view from the riverbank.' },
      { question: 'Can I fly a drone in Nashville parks?', answer: 'Not for photos or filming. Metro Parks only allows drones at its designated flying fields.' },
    ],
    cta: {
      heading: 'Want photos at one of these spots?',
      text: 'Brand sessions, headshots and team portraits can be planned around any of these locations, including the permit.',
      href: '/services/photography',
      label: 'See photography services',
      secondary: { href: '/contact?service=Photography', label: 'Ask about a date' },
    },
    related: ['headshot-session-guide', 'video-production-cost-nashville'],
    sources: [
      { label: 'Metro Parks: photography and film permits', url: 'https://www.nashville.gov/departments/parks/permits-rentals-and-reservations/film-video-and-photography-permit' },
      { label: 'Metro Parks: permit application and fees', url: 'https://www.nashville.gov/departments/parks/permits-rentals-and-reservations/film-video-and-photography-permit/permit-application' },
      { label: 'Mayor’s Office of Film and Special Events: permits', url: 'https://www.nashville.gov/departments/mayor/office-entertainment/permits' },
      { label: 'Cheekwood: weddings, rentals and photography', url: 'https://cheekwood.org/weddings-facility-rentals/' },
    ],
  },

  {
    slug: 'real-estate-photography-cost-nashville',
    title: 'How Much Does Real Estate Photography Cost in Nashville?',
    h1: 'How much real estate photography costs in Nashville.',
    description: 'What listing photos cost in Nashville and Middle Tennessee, what changes the price (square footage, video, twilight, rush delivery, travel) and what should be included in a professional package.',
    eyebrow: 'Real estate',
    lead: 'A straight answer for agents and sellers: what a listing shoot costs, what pushes the price up, and what you should expect to get for it.',
    published: '2026-12-07',
    updated: '2026-12-07',
    topic: 'Real estate',
    image: listingKitchen,
    sections: [
      {
        heading: 'The short answer',
        paragraphs: [
          'Most listing photo packages are priced by the size of the home, with add-ons for video, twilight and other extras. My listing package starts at $275 for homes up to 2,500 square feet, with 25–35 edited images delivered in 48 hours. Listing photos plus a walkthrough video start at $650, filmed in the same visit.',
          'Larger homes, outbuildings, acreage and add-ons take longer on site and cost more. Every quote is confirmed in writing before the shoot, so there are no surprises on the invoice.',
        ],
      },
      {
        heading: 'What changes the price',
        list: [
          'Square footage: bigger homes mean more rooms, more angles and more editing.',
          'Outbuildings and land: barns, guest houses, pools and acreage all add time.',
          'Video: a walkthrough adds filming time and a separate edit.',
          'Twilight exteriors: a second visit, or a later start, timed to sunset.',
          'Rush delivery: faster turnaround when a listing date is tight, if the schedule allows.',
          'Travel: homes well outside the core service area may carry a travel fee.',
        ],
      },
      {
        heading: 'Add-ons, and when they pay off',
        paragraphs: [
          'Not every listing needs every extra. A rough guide:',
        ],
        list: [
          'Walkthrough video: homes with flow, land or outdoor living that photos can’t fully show. More in [is a listing video worth it?](/guides/real-estate-video-worth-it).',
          'Twilight exteriors: homes with lots of front windows, good landscape lighting or a pool. See [when twilight photos are worth it](/guides/twilight-real-estate-photos).',
          'Detail shots: finishes, fixtures and craftsmanship on higher-end or newly renovated homes.',
          'Rush delivery: when the listing date is set and the shoot can only happen the day before.',
        ],
      },
      {
        heading: 'What a professional package should include',
        paragraphs: [
          'Whoever you hire, check that these are covered before you book:',
        ],
        list: [
          'Window and exposure blending, so rooms look bright and the view outside the window isn’t blown out to white.',
          'Straight vertical lines. Tilted walls are the quickest giveaway of a rushed shoot.',
          'Consistent color, so white walls look white in every room.',
          'MLS-ready sizes and web sizes, delivered together.',
          'A delivery time you can plan the listing date around (48 hours is standard).',
          'Clear usage rights: the photos can be used to market the listing.',
        ],
      },
      {
        heading: 'Is it worth paying for?',
        paragraphs: [
          'Photos are the first showing. In the National Association of Realtors’ buyer surveys, photos have consistently topped the list of most useful features on home-search websites: in the 2018 survey, 87% of buyers who searched online called photos very useful.',
          'For a seller, the photos are what decide whether a buyer clicks into the listing at all. For an agent, they are also marketing for the next listing appointment.',
        ],
      },
      {
        heading: 'Phone photos vs. a professional shoot',
        paragraphs: [
          'Phones are good cameras now, but listing photos are a specific job. The hard parts are the ones a phone handles worst: bright windows next to dark interiors, wide rooms without bent walls, and consistent color from room to room.',
          'A professional shoot also brings a plan: the order rooms are photographed in, which angles show the size and flow of the home, and an edit that keeps every photo looking like the same house on the same day.',
        ],
      },
      {
        heading: 'Who usually pays',
        paragraphs: [
          'Usually the listing agent books and pays for the photos as part of their marketing, though some agents pass the cost to the seller or offer premium packages as an option. Either way, agree on it before the listing agreement is signed so it isn’t a surprise later.',
        ],
      },
      {
        heading: 'Questions to ask before you book',
        list: [
          'How many edited photos will I get, and how soon?',
          'Are windows blended, or will they be blown out?',
          'Are the files sized for the MLS and for the web?',
          'What happens if it rains on the day of the shoot?',
          'Can the photos be used for the agent’s own marketing as well as the listing?',
        ],
      },
      {
        heading: 'How to get the most out of the shoot',
        paragraphs: [
          'Most of what makes a home photograph well happens before the photographer arrives: clear counters, every light on, blinds open to the same height, cars out of the driveway. The [listing photo checklist](/real-estate/listing-photo-checklist) covers it room by room, and you can send it straight to the homeowner.',
        ],
      },
    ],
    faqs: [
      { question: 'How much do listing photos cost in Nashville?', answer: 'Morse Media’s listing package starts at $275 for homes up to 2,500 square feet, with 25–35 edited images delivered in 48 hours. Photos plus a walkthrough video start at $650.' },
      { question: 'How long does a real estate photo shoot take?', answer: 'Most homes up to 2,500 square feet take about one to two hours on site. Larger homes, outbuildings and add-ons take longer.' },
      { question: 'How fast are listing photos delivered?', answer: 'Standard delivery is within 48 hours of the shoot. Faster turnaround can be arranged for tight listing dates if the schedule allows.' },
    ],
    cta: {
      heading: 'Listing coming up?',
      text: 'Send the address or town, the square footage and the date you want it live.',
      href: '/real-estate#book',
      label: 'Book a listing shoot',
      secondary: { href: '/portfolio/real-estate', label: 'See a full listing shoot' },
    },
    related: ['real-estate-video-worth-it', 'twilight-real-estate-photos'],
    sources: [
      { label: 'NAR: Real Estate in a Digital Age 2019 (2018 Profile of Home Buyers and Sellers data)', url: 'https://www.nar.realtor/sites/default/files/documents/2019-real-estate-in-a-digital-age-08-22-2019.pdf' },
    ],
  },

  {
    slug: 'real-estate-video-worth-it',
    title: 'Is Real Estate Video Worth It for Your Listing?',
    h1: 'Is a listing video worth it?',
    description: 'When a walkthrough video earns its cost on a Nashville listing, when photos alone are enough, and what a good listing video should include: length, vertical cuts and branded and unbranded versions.',
    eyebrow: 'Real estate',
    lead: 'Video isn’t right for every listing. Here is how to decide, and what to ask for when it is.',
    published: '2026-12-07',
    updated: '2026-12-07',
    topic: 'Real estate',
    image: tourPoster,
    sections: [
      {
        heading: 'When video is worth it',
        list: [
          'Homes where flow matters: open plans, unusual layouts and homes where the photos can’t show how rooms connect.',
          'Homes with a story outside: land, a barn, a pool, a view or a big backyard.',
          'Higher price points, where buyers expect more and out-of-town buyers may decide whether to fly in.',
          'Agents building a brand: a good video gets shared on Instagram, TikTok and YouTube, and it markets the agent as much as the house.',
        ],
      },
      {
        heading: 'When photos alone are fine',
        paragraphs: [
          'A small condo, a starter home in a hot market or a listing that will likely go under contract in a weekend usually doesn’t need video. Spend the money on a strong photo set and, if the exterior is the selling point, a twilight shot.',
        ],
      },
      {
        heading: 'What a good listing video includes',
        list: [
          'Length: 60–90 seconds. Long enough to walk the main spaces, short enough that people finish it.',
          'A route that makes sense: front exterior, entry, main living spaces, kitchen, primary suite, outdoor spaces.',
          'Smooth, steady movement and the same color as the photos.',
          'A vertical cut for Reels, TikTok and Shorts, not just a widescreen version.',
          'Branded and unbranded versions. Many MLSs only allow unbranded media in the listing itself.',
        ],
      },
      {
        heading: 'What it costs and how long it takes',
        paragraphs: [
          'Adding video means more time on site and a separate edit. My photo + video package starts at $650, with photos in 48 hours and the video within three business days, both captured in one visit so the seller only has to get the home ready once.',
        ],
      },
      {
        heading: 'How long it takes on site',
        paragraphs: [
          'Adding video means extra time on site, but it all happens in the same visit. The photos are captured first while the home is perfectly staged, then the walkthrough is filmed along the planned route. Homes with land, outbuildings or a pool take longer, and that time is confirmed when you book.',
        ],
      },
      {
        heading: 'Video vs. a 3D tour',
        paragraphs: [
          'They do different jobs. A 3D tour lets a buyer wander and check details on their own; a video tells the story of the home in a minute and travels well on social media. If you only pick one for a home with great outdoor space or a strong sense of place, video usually does more.',
        ],
      },
      {
        heading: 'Planning a listing video',
        paragraphs: [
          'The best listing videos are planned before anyone presses record. A few things make the difference:',
        ],
        list: [
          'Shoot on a clear day if you can, at the time the light flatters the front of the house.',
          'Prepare the home as you would for photos, and then a little more: video shows every room in motion, so piles in corners and open closet doors are harder to hide.',
          'Decide where the video will live first. A video for Instagram and a video for the MLS listing page need different edits.',
          'Tell the videographer about the details buyers should notice: the view from the porch, the new kitchen, the workshop in the barn.',
        ],
      },
      {
        heading: 'Getting the most out of the video',
        list: [
          'Put the unbranded version on the MLS listing and the branded version on your own channels.',
          'Post the vertical cut as a Reel or TikTok the day the listing goes live, and again when an open house is coming up.',
          'Add it to the listing email you send to your buyer list and past clients.',
          'Keep it for your own portfolio. Good listing videos help win the next listing appointment.',
        ],
      },
      {
        heading: 'Common mistakes',
        list: [
          'Videos that run three or four minutes. People stop watching.',
          'Fast, shaky movement or spinning shots that make viewers seasick.',
          'Music that drowns out the house, or that isn’t licensed for social media.',
          'No vertical version, so the video looks tiny on a phone.',
        ],
      },
    ],
    faqs: [
      { question: 'How long should a real estate video be?', answer: 'About 60–90 seconds for the main walkthrough, plus a shorter vertical cut for social media.' },
      { question: 'Can a listing video go on the MLS?', answer: 'Usually yes, as an unbranded version. Check your MLS rules; Morse Media delivers branded and unbranded versions.' },
    ],
    cta: {
      heading: 'See a full photo + video listing',
      text: 'Watch the walkthrough and see the photos from the same visit.',
      href: '/portfolio/real-estate',
      label: 'See the listing',
      secondary: { href: '/real-estate#book', label: 'Book photo + video' },
    },
    related: ['real-estate-photography-cost-nashville', 'twilight-real-estate-photos'],
  },

  {
    slug: 'twilight-real-estate-photos',
    title: 'Twilight Real Estate Photos: When They’re Worth It',
    h1: 'Twilight listing photos: when to add them and when to skip them.',
    description: 'What twilight real estate photos are, which homes they suit, when to schedule them in Nashville through the year and how to prepare a home for a dusk shoot.',
    eyebrow: 'Real estate',
    lead: 'One good twilight exterior can become the lead photo of a listing. It isn’t right for every home, though, and timing is everything.',
    published: '2026-12-07',
    updated: '2026-12-07',
    topic: 'Real estate',
    image: farmhouseFront,
    sections: [
      {
        heading: 'What a twilight photo is',
        paragraphs: [
          'A twilight photo is taken in the short window after sunset, when the sky turns deep blue and the home’s interior and landscape lights glow warm against it. Done well, it makes a house look welcoming and stands out among daytime photos in search results.',
        ],
      },
      {
        heading: 'Homes that suit twilight',
        list: [
          'Homes with lots of front windows, so the interior glow shows.',
          'Strong landscape or porch lighting, or a lit pool.',
          'Homes whose front faces away from the sun in the afternoon, where daytime exteriors end up backlit.',
          'Higher-end listings, where the lead photo has to compete for attention.',
        ],
      },
      {
        heading: 'When to skip it',
        paragraphs: [
          'A front with few windows, a home tucked under heavy trees or a busy street with traffic lights doesn’t gain much from twilight. Put the effort into a strong daytime set instead.',
        ],
        image: listingPool,
      },
      {
        heading: 'Timing in Nashville',
        paragraphs: [
          'The usable window is roughly 15 to 30 minutes after sunset. In Nashville that means a start around 4:45 pm in December and closer to 8:30 pm in late June. Twilight is usually booked as an add-on, either at the end of a late-afternoon shoot or as a short return visit.',
          'Clear evenings give the deepest blue skies, but a few clouds can add color. Heavy overcast or rain means rescheduling.',
        ],
      },
      {
        heading: 'What happens on site',
        paragraphs: [
          'The photographer arrives before sunset to set up the main angles while there is still enough light to compose. As the sky darkens, the same frames are captured several times, and the final image is built from the moment when the sky, the windows and the landscape lights are best balanced.',
          'Because the window is short, a twilight session usually covers two to four exterior angles: the front, maybe a front corner, and the backyard or pool if it is lit. Plan which views matter most before the day.',
        ],
      },
      {
        heading: 'Twilight in the winter months',
        paragraphs: [
          'Short winter days work in your favor. With sunset around 4:30 pm in December, a twilight shot can follow a mid-afternoon interior shoot without a second trip, and it is done before dinner. In summer the window moves past 8:30 pm, so twilight is more often booked as a short return visit.',
        ],
      },
      {
        heading: 'How to prepare the home',
        list: [
          'Replace dead bulbs inside and out, and use matching warm bulbs where you can.',
          'Turn on every interior light, porch light and landscape light before the photographer arrives.',
          'Open blinds and curtains on the front windows.',
          'Move cars, trash bins and hoses out of view.',
          'Turn on pool or fountain lights, and the fireplace if it’s visible.',
        ],
      },
      {
        heading: 'Real twilight vs. virtual twilight',
        paragraphs: [
          'A virtual twilight is a daytime photo edited to look like dusk: a new sky is dropped in and the windows are made to glow. It is cheaper and can look fine at a glance, but the light rarely matches the house, and the effect falls apart where real light would spill onto the porch, the lawn and the walls.',
          'A real twilight shoot captures the home with its actual lights on. It costs more because it is timed to a short window, but it is honest about what the house looks like in the evening, which matters to buyers who visit in person later.',
        ],
      },
      {
        heading: 'Which shot to lead with',
        paragraphs: [
          'If the twilight front exterior is strong, it often makes the best first photo: it stands out among daytime listings in search results. The daytime front should still be in the set, usually second, so buyers know what the house looks like when they drive by.',
          'A twilight shot of the backyard or pool can be just as valuable as the front, especially for homes where outdoor living is the main selling point.',
        ],
      },
    ],
    faqs: [
      { question: 'When are twilight real estate photos taken?', answer: 'In the 15–30 minutes after sunset, when the sky is deep blue and the home’s lights balance with it. In Nashville that is around 4:45 pm in December and around 8:30 pm in late June.' },
      { question: 'Can daytime photos be edited to look like twilight?', answer: 'They can, but a real twilight photo with the actual lights on looks more natural. If you use a virtual twilight, label it as edited if your MLS requires it.' },
    ],
    cta: {
      heading: 'Add twilight to a listing shoot',
      text: 'Twilight exteriors are available as an add-on to any listing package.',
      href: '/real-estate#book',
      label: 'Book a listing shoot',
      secondary: { href: '/real-estate/listing-photo-checklist', label: 'Seller checklist' },
    },
    related: ['real-estate-photography-cost-nashville', 'real-estate-video-worth-it'],
  },

  {
    slug: 'video-production-cost-nashville',
    title: 'How Much Does Video Production Cost in Nashville?',
    h1: 'How much video production costs in Nashville.',
    description: 'What brand videos, commercials, social video and event films cost in Nashville, what drives the price (planning, crew, filming days, editing, music) and how to get an accurate quote.',
    eyebrow: 'Video',
    lead: 'Video quotes can look all over the place. Here is what actually drives the price, with real starting points for common projects.',
    published: '2026-12-07',
    updated: '2026-12-07',
    topic: 'Video',
    sections: [
      {
        heading: 'Starting points for common projects',
        paragraphs: [
          'These are Morse Media’s published starting prices, so you have real numbers to compare against:',
        ],
        list: [
          'Short-form video, from $1,800: a half-day of filming and a 30–90 second edit, with vertical cuts for social.',
          'Event highlight film, from $1,200: up to three hours of filming and a 60–120 second film.',
          'Commercial or brand film, from $3,500: creative brief, storyboard, up to a full day of filming, interviews or voiceover, color and sound finishing.',
          'Monthly photo and video content, from $1,400 a month: a planned shoot each month with 30+ photos and four short vertical videos.',
        ],
      },
      {
        heading: 'A typical timeline',
        list: [
          'Week 1: a call to agree on the goal, audience, length and formats, then a shot plan or script.',
          'Filming day: half a day for most short-form work, a full day for interview-led brand films.',
          'Week 2: first edit, with color, sound, music and captions.',
          'Revisions: one to three rounds, depending on the package.',
          'Delivery: the widescreen master plus vertical and square cuts, ready to post.',
        ],
      },
      {
        heading: 'What drives the price',
        list: [
          'Planning: a clear brief, script or storyboard takes time, and it is what makes the shoot efficient.',
          'Filming time: a half-day versus a full day, and how many locations.',
          'Crew: one shooter, or a team with audio, lighting and a producer.',
          'People on camera: interviews, actors or voiceover talent.',
          'Editing: runtime, number of versions, graphics, captions and rounds of revisions.',
          'Music: licensed tracks for commercial use.',
          'Permits and locations: filming on public property in Nashville needs a city film permit.',
        ],
      },
      {
        heading: 'Where you can save money',
        list: [
          'Film several videos in one day: a hero video plus short social cuts from the same footage.',
          'Bring a reference video you like. It cuts down on back-and-forth.',
          'Keep the location count low; moving a crew eats hours.',
          'Use footage you already have where it fits; editing existing material costs less than filming new.',
        ],
      },
      {
        heading: 'One-off videos vs. ongoing content',
        paragraphs: [
          'A single brand film is an investment that should work for a year or more: on the homepage, in sales pitches, at events and in ads. Social media needs something new every week, which is where a regular shoot pays off. Many businesses do both: one main brand video, then a smaller monthly shoot to keep feeds fresh.',
          'If you are not sure which you need, start with what you will actually post in the next three months, and work backwards from there.',
        ],
      },
      {
        heading: 'How to get an accurate quote',
        paragraphs: [
          'Send the goal of the video, where it will be shown, the length you have in mind, your deadline and a reference you like. With those five things, a producer can give you a real number instead of a range.',
          'Ask what is included in writing: filming hours, number of edits, revision rounds, music licensing and the formats delivered (widescreen, vertical, square).',
        ],
      },
      {
        heading: 'What a written quote should include',
        list: [
          'The deliverables: how many videos, how long each one is and which formats.',
          'Filming time and locations, and whether a second shooter or audio person is included.',
          'Pre-production: concept, script, storyboard or shot list.',
          'Editing: color, sound, music, captions and graphics.',
          'Revision rounds, and what counts as a revision versus a new request.',
          'Music licensing terms, especially if the video will run as a paid ad.',
          'The delivery date, and the payment schedule.',
        ],
      },
      {
        heading: 'Talking about budget',
        paragraphs: [
          'It can feel awkward to share a budget, but it is the fastest way to a useful proposal. A producer can tell you what is realistic for that number, where to spend and where to save, instead of guessing and sending a quote that is either padded or impossible.',
        ],
      },
    ],
    faqs: [
      { question: 'How much does a brand video cost in Nashville?', answer: 'At Morse Media, short-form brand videos start at $1,800 and full brand films or commercials start at $3,500. The final price depends on planning, filming time, crew and editing.' },
      { question: 'How long does a video project take?', answer: 'Usually one to two weeks from filming to final delivery, depending on revisions. Planning happens before that.' },
    ],
    cta: {
      heading: 'Planning a video?',
      text: 'Share the goal, where it will be shown, the runtime and your deadline, and you’ll get a written quote.',
      href: '/services/video-production',
      label: 'See video production',
      secondary: { href: '/contact?service=Video%20production', label: 'Request a quote' },
    },
    related: ['hiring-a-video-production-company-nashville', 'short-form-video-for-local-business'],
    sources: [
      { label: 'Mayor’s Office of Film and Special Events: permits', url: 'https://www.nashville.gov/departments/mayor/office-entertainment/permits' },
    ],
  },

  {
    slug: 'hiring-a-video-production-company-nashville',
    title: 'How to Hire a Video Production Company in Nashville',
    h1: 'How to hire a video production company in Nashville: 10 questions to ask.',
    description: 'A practical checklist for choosing a Nashville video production company or videographer: what to look for in a portfolio, the questions to ask before you sign and the red flags to watch for.',
    eyebrow: 'Video',
    lead: 'Nashville has no shortage of people with cameras. These questions help you find the one who will deliver the video you actually need.',
    published: '2026-12-07',
    updated: '2026-12-07',
    topic: 'Video',
    sections: [
      {
        heading: 'Start with the portfolio',
        paragraphs: [
          'Look for work that is close to what you need: a restaurant promo if you run a restaurant, interview-led films if your story needs people talking. Watch a few pieces all the way through. Is the audio clean? Do the edits have a point, or is it just pretty footage set to music?',
        ],
      },
      {
        heading: '10 questions to ask',
        list: [
          'Who will actually film and edit the project?',
          'What is included: filming hours, number of edits, revision rounds?',
          'Which formats will we get: widescreen, vertical, square, captions?',
          'Is the music licensed for commercial use, including ads?',
          'Who handles permits and locations?',
          'What do you need from us before the shoot?',
          'What is the timeline from filming to final delivery?',
          'Can we use the footage later for other projects?',
          'Who owns the raw footage, and can we get it?',
          'What happens if the shoot is rained out or someone is sick?',
        ],
      },
      {
        heading: 'Red flags',
        list: [
          'No written quote or scope, just a day rate.',
          'A portfolio that is all drone shots and no audio.',
          'Vague answers about music licensing.',
          'No plan for vertical video when you need social content.',
          'Unlimited revisions with no defined process. That usually means nobody owns the plan.',
        ],
      },
      {
        heading: 'How the process usually works',
        list: [
          'Discovery call: the goal, audience, where the video will be shown, deadline and budget.',
          'Proposal: a written scope with what is included, the timeline and the price.',
          'Pre-production: script or shot list, locations, schedule, people on camera.',
          'Filming: one or more shoot days, with the plan agreed in advance.',
          'Editing: a first cut, your feedback, then revisions.',
          'Delivery: final files in every format you need, plus anything agreed about raw footage.',
        ],
      },
      {
        heading: 'Contracts and rights',
        paragraphs: [
          'Before you sign, make sure the agreement says how you can use the final video: website, social media, paid ads, broadcast or events. Ask about music in particular. A track licensed for a website may not be licensed for a paid ad, and platforms can mute or block videos with unlicensed music.',
          'Also agree on what happens to the raw footage. Some producers keep it, some hand it over, and some charge for it. Any of these can be fine, as long as it is in writing.',
        ],
      },
      {
        heading: 'Agency, crew or solo videographer?',
        paragraphs: [
          'An agency handles strategy and big multi-day productions, at agency prices. A solo videographer or small studio is usually faster and more affordable for brand films, social content and event coverage, and you talk to the person filming. Many Nashville businesses start with a small studio and scale up only when a project needs a bigger crew.',
        ],
      },
      {
        heading: 'Reviews, references and local knowledge',
        paragraphs: [
          'Read the reviews on Google, and ask for a reference from a past client with a similar project. A two-minute call with someone who has worked with the producer tells you more than any reel: did they hit the deadline, were they easy to work with, and did the video get used?',
          'Local experience helps too. Someone who films around Nashville regularly knows which locations need permits, where the light falls at different times of day, and how quickly a summer storm can roll in, and plans for all of it.',
        ],
      },
      {
        heading: 'Prepare for a better quote',
        paragraphs: [
          'Before you reach out, write down the goal of the video, the audience, where it will live, your deadline and your budget range. Add one or two reference videos you like. See [what video production costs in Nashville](/guides/video-production-cost-nashville) for real starting points.',
        ],
      },
    ],
    cta: {
      heading: 'Talk through your project',
      text: 'Brand films, social video and event recaps, planned around one clear message.',
      href: '/services/video-production',
      label: 'See video production',
      secondary: { href: '/contact?service=Video%20production', label: 'Request a quote' },
    },
    related: ['video-production-cost-nashville', 'short-form-video-for-local-business'],
  },

  {
    slug: 'headshot-session-guide',
    title: 'How to Prepare for a Headshot Session in Nashville',
    h1: 'How to prepare for a professional headshot.',
    description: 'What to wear, how to prepare and where to shoot headshots and team portraits in Nashville, plus how to get a consistent look for a whole team, in the office or on location.',
    eyebrow: 'Photography',
    lead: 'A good headshot is mostly preparation. Here is how to show up ready, for yourself or for a whole team.',
    published: '2026-12-07',
    updated: '2026-12-07',
    topic: 'Photography',
    sections: [
      {
        heading: 'What to wear',
        list: [
          'Solid colors in mid-tones: navy, gray, deep green, burgundy, soft blue. Skip busy patterns and thin stripes.',
          'What you would wear to an important meeting in your field, one step up.',
          'Clothes that fit well through the shoulders and collar; that is what shows.',
          'Bring a second top or jacket so you have options.',
          'For teams, agree on a dress code (all jackets, or all open collars) so the photos match on the website.',
        ],
      },
      {
        heading: 'The day before and the day of',
        list: [
          'Get a haircut a few days before, not the day before.',
          'Sleep and drink water. It shows.',
          'Bring a lint roller, a comb and anything you use for touch-ups.',
          'Glasses: keep them on if you wear them every day. Anti-glare lenses help.',
          'Arrive a few minutes early so you aren’t rushed in front of the camera.',
        ],
      },
      {
        heading: 'Expression and posing',
        paragraphs: [
          'Most people are stiff for the first few frames, and that is normal. A good photographer will talk you through small adjustments: chin slightly forward and down, shoulders angled, weight on the back foot. Think of someone you like seeing and the expression usually follows.',
          'Decide in advance what the photo needs to say. A lawyer’s headshot and a creative director’s headshot can be equally professional and look quite different.',
        ],
      },
      {
        heading: 'In the office or on location?',
        paragraphs: [
          'For teams, bringing a portable studio to the office is the easiest option: everyone steps away for ten minutes, and the whole team gets the same background and light. Morse Media photographs up to eight people in about two hours, with one retouched image per person.',
          'For a personal brand, an outdoor or environmental portrait can say more about you: a café, a studio, a street in your neighborhood. The [Nashville photo spots guide](/guides/nashville-photo-spots) has ideas, and which places need a permit.',
        ],
      },
      {
        heading: 'Planning a team headshot day',
        list: [
          'Book a conference room or a quiet corner with about 10 by 12 feet of space and a power outlet.',
          'Send a schedule with ten-minute slots, and a reminder of the dress code the day before.',
          'Put the people with the busiest calendars first, before meetings run over.',
          'Have someone on the team keep the line moving and catch late arrivals.',
          'Collect names in the order people are photographed, so files are labeled correctly.',
        ],
      },
      {
        heading: 'Where your headshot will be used',
        paragraphs: [
          'Think about every place the photo will appear: website team page, LinkedIn, email signatures, press releases, speaker bios and printed materials. Ask for a tight crop for small profile images and a looser crop with room around you for websites and print, so one session covers everything.',
        ],
      },
      {
        heading: 'Keeping new hires consistent',
        paragraphs: [
          'Write down the setup the first time: background, distance, lighting and crop. Then a new hire’s headshot six months later still matches the team page. Ask your photographer to keep those notes for you.',
        ],
      },
      {
        heading: 'After the shoot',
        paragraphs: [
          'Most headshot sessions include a short selection step: you look through the proofs and choose your favorite. Retouching should clean up temporary things like stray hairs, blemishes and lint while keeping you looking like yourself. If you want something changed, say so; it is your face.',
          'Ask for the final files in a high-resolution version for print and a smaller version for web and email, so nobody has to resize them later.',
        ],
      },
      {
        heading: 'Headshots vs. a personal brand session',
        paragraphs: [
          'A headshot is one clean, consistent image for profiles and team pages. A personal brand session goes further: you at work, in your space, with your clients or your product, so you have a set of images for your website, social media and press. If you are self-employed or the face of your business, a brand session usually gets used far more than a single headshot.',
        ],
      },
    ],
    faqs: [
      { question: 'How much do team headshots cost in Nashville?', answer: 'Morse Media’s headshots and team portraits start at $450 for up to eight people in about two hours, with one retouched image per person.' },
      { question: 'What color should I wear for a headshot?', answer: 'Solid mid-tone colors like navy, gray, deep green or burgundy photograph well. Avoid busy patterns and thin stripes.' },
    ],
    cta: {
      heading: 'Headshots for you or your team',
      text: 'Portable studio or natural light, at your office or on location anywhere in the Nashville area.',
      href: '/services/photography',
      label: 'See photography services',
      secondary: { href: '/contact?service=Headshots%20%26%20team%20portraits', label: 'Book headshots' },
    },
    related: ['nashville-photo-spots', 'short-form-video-for-local-business'],
  },

  {
    slug: 'short-form-video-for-local-business',
    title: 'Short-Form Video for Nashville Small Businesses',
    h1: 'Short-form video for local businesses: what to post and how to make it.',
    description: 'A practical guide to Reels, TikTok and Shorts for Nashville small businesses: video ideas that work, how often to post, what to film yourself and when to hire help.',
    eyebrow: 'Video',
    lead: 'Short vertical video is where many people discover local businesses now. You don’t need a studio to start, just a plan you can stick to.',
    published: '2026-12-07',
    updated: '2026-12-07',
    topic: 'Video',
    sections: [
      {
        heading: 'Ideas that work for local businesses',
        list: [
          'Behind the scenes: how the coffee is roasted, the dish is plated or the repair gets done.',
          'Meet the team: one person, one question, 20 seconds.',
          'Before and after: a room, a cut, a restoration, a cleanup.',
          'Answer a question customers ask you every week.',
          'What’s new this week: a seasonal menu, new stock, an event.',
          'Show the neighborhood: what is around you, and why people stop by.',
        ],
      },
      {
        heading: 'Keep it short and clear',
        list: [
          'Hook in the first second or two: show the result, or ask the question.',
          'Most people watch without sound, so add captions.',
          'Film vertically, in good light, with the phone steady.',
          'Keep most videos between 10 and 45 seconds.',
          'End with one clear next step: visit, call, book, or follow.',
        ],
      },
      {
        heading: 'How often to post',
        paragraphs: [
          'Consistency beats volume. Two or three videos a week that you can keep up for months will do more than a burst of daily posts that stops after two weeks. Batch-film on one day and post through the week.',
        ],
      },
      {
        heading: 'A four-week starter plan',
        list: [
          'Week 1: introduce yourself. Who you are, what you make or do, and where to find you.',
          'Week 2: behind the scenes. Show one process from start to finish.',
          'Week 3: answer three questions customers ask you all the time, one per video.',
          'Week 4: show a happy customer, a finished project or a before and after.',
          'Then repeat what worked best, and drop what didn’t.',
        ],
      },
      {
        heading: 'Simple gear that helps',
        list: [
          'A phone you already have, with the lens wiped clean.',
          'A small clip-on microphone for anything with talking.',
          'A window for light, or an inexpensive LED panel.',
          'A small tripod or phone clamp for steady shots.',
        ],
      },
      {
        heading: 'How to tell what is working',
        paragraphs: [
          'Watch how long people stay, not just how many views a video gets. Shares, saves and comments tell you what your audience wants more of. Look at your best five videos every month and make more like them.',
        ],
      },
      {
        heading: 'Mistakes that hold local accounts back',
        list: [
          'Starting strong and then going quiet for months.',
          'Only posting ads and offers, with nothing worth watching for its own sake.',
          'Long intros. Get to the point in the first second or two.',
          'Forgetting to say where you are. Local customers need to know you are nearby.',
          'Never replying to comments. Conversations are part of the reach.',
        ],
      },
      {
        heading: 'What to film yourself, and when to hire help',
        paragraphs: [
          'Quick, everyday clips are great filmed on a phone; they feel real. Bring in a professional for the pieces that carry your brand for months: the main brand video, a polished promo, or a monthly batch of content so you always have something good to post.',
          'Morse Media’s monthly content plan is one half-day shoot a month with 30+ edited photos and four vertical videos, from $1,400 a month. Single short-form videos start at $1,800, with widescreen and vertical cuts from the same shoot.',
        ],
      },
      {
        heading: 'Get more from every shoot',
        paragraphs: [
          'One planned shoot can feed weeks of posts: a main video for the website, several short cuts for social, still photos pulled for posts and stories, and clips for ads. Planning for all of those before filming starts is what makes a professional shoot good value.',
        ],
      },
    ],
    faqs: [
      { question: 'How long should a Reel or TikTok be for a business?', answer: 'Most should be 10–45 seconds, with a clear hook in the first second or two and captions for people watching without sound.' },
      { question: 'How often should a small business post short videos?', answer: 'Two or three a week that you can sustain is a good target. Batch-film on one day and schedule posts through the week.' },
    ],
    cta: {
      heading: 'Always have something good to post',
      text: 'A planned shoot every month: photos and vertical video for social, web and ads.',
      href: '/services/monthly-content',
      label: 'See monthly content',
      secondary: { href: '/services/video-production', label: 'Video production' },
    },
    related: ['video-production-cost-nashville', 'hiring-a-video-production-company-nashville'],
  },
];

export const guidesIndex = {
  path: '/guides',
  title: 'Photo & Video Guides for Nashville Businesses and Agents',
  description: 'Practical guides from Morse Media: real estate photography costs, listing video, twilight photos, video production pricing, headshots and the best photo spots in Nashville.',
};

export const guidePath = (slug: string) => `/guides/${slug}`;
export const getGuide = (slug: string) => guides.find((guide) => guide.slug === slug);

/** Words in a guide, for the reading-time label. */
export function guideWordCount(guide: Guide) {
  const text = [guide.lead, ...guide.sections.flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.list ?? [])]), ...(guide.faqs ?? []).flatMap((f) => [f.question, f.answer])].join(' ');
  return text.split(/\s+/).filter(Boolean).length;
}

export const readingMinutes = (guide: Guide) => Math.max(2, Math.round(guideWordCount(guide) / 230));
