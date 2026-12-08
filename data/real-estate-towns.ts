// Real estate photography pages for each part of the metro, at /real-estate/<slug>. Each page is written
// for the homes and listing conditions in that area, so it answers searches like "real estate photographer
// Franklin TN" with something useful rather than a copy of the main /real-estate page.
// Keep claims general and true: no invented client counts or addresses. Slugs match /areas/<slug> where an
// area page exists, so the two can link to each other.

export type TownHomeType = { name: string; detail: string };
export type TownTip = { title: string; detail: string };

export type RealEstateTown = {
  slug: string;
  /** Matching /areas page, when there is one. */
  areaSlug?: string;
  name: string;
  county: string;
  /** Under ~46 characters; " | Morse Media" is added. */
  title: string;
  description: string;
  h1: string;
  lead: string;
  towns: string[];
  intro: string[];
  homeTypes: TownHomeType[];
  tips: TownTip[];
  faqs: { question: string; answer: string }[];
  /** Guides that fit this market best. */
  guides: string[];
};

export const realEstateTowns: RealEstateTown[] = [
  {
    slug: 'nashville',
    areaSlug: 'east-nashville',
    name: 'Nashville',
    county: 'Davidson County',
    title: 'Real Estate Photographer in Nashville, TN',
    description: 'Listing photos and walkthrough video for Nashville agents: East Nashville bungalows, tall-and-skinny new builds, condos and mid-century ranches. From $275, delivered in 48 hours.',
    h1: 'Real estate photography in Nashville.',
    lead: 'Listing photos and walkthrough video for homes across Davidson County, from East Nashville bungalows to downtown condos, delivered MLS-ready within 48 hours.',
    towns: ['East Nashville', '12South', 'Sylvan Park', 'The Nations', 'Germantown', 'Green Hills', 'Donelson', 'Inglewood', 'Madison', 'Bellevue', 'Antioch', 'Old Hickory'],
    intro: [
      'Nashville listings range from 100-year-old Victorians to brand-new infill homes on the same street, and buyers scroll past all of them on the same phone screen. The photos have to make a small bungalow feel open, a tall new build feel like a home, and a condo feel worth the HOA.',
      'Every shoot is planned for the home in front of the camera: the angles that show how the rooms connect, the time of day that suits the front of the house, and an edit that keeps windows, walls and color looking true.',
    ],
    homeTypes: [
      { name: 'Bungalows and Victorians', detail: 'Older homes in East Nashville, Sylvan Park and 12South with smaller rooms, original details and porches. Careful wide angles keep rooms open without bending the walls, and detail shots show off the trim, floors and fireplaces.' },
      { name: 'Tall-and-skinny new builds', detail: 'Narrow infill homes on split lots. Exteriors are planned around the neighbor a few feet away, and interiors are photographed to show the open main floor, the stair and the rooftop or upstairs deck.' },
      { name: 'Condos and townhomes', detail: 'Units in Midtown, the Gulch, Germantown and downtown, where the view, the light and the building amenities sell the listing. Window views are balanced against the interior so the skyline isn’t blown out to white.' },
      { name: 'Mid-century ranches', detail: 'One-level homes in Donelson, Inglewood, Madison and Bellevue, often freshly renovated. The goal is to show the updates and the flow from the kitchen to the living areas and yard.' },
    ],
    tips: [
      { title: 'Street parking and neighbors', detail: 'On tight streets, cars and trash bins are the biggest problem in exterior photos. Ask the seller to clear the driveway and the curb in front of the house, and book a time when the street is quiet.' },
      { title: 'Small rooms', detail: 'Remove one or two pieces of furniture from small bedrooms and living rooms before the shoot. A little extra floor space reads as a bigger room.' },
      { title: 'Condo access', detail: 'Reserve the elevator or a loading spot if the building requires it, and arrange access to the pool, gym and rooftop so amenities can be photographed in the same visit.' },
    ],
    faqs: [
      { question: 'Do you photograph condos in downtown Nashville?', answer: 'Yes. Condos and townhomes in Midtown, the Gulch, Germantown and downtown are photographed with window views balanced against the interior, plus the building amenities if access is arranged.' },
      { question: 'How much are listing photos in Nashville?', answer: 'Listing photos start at $275 for homes up to 2,500 square feet, with 25–35 edited images delivered within 48 hours. Listing photos plus a walkthrough video start at $650.' },
      { question: 'Which Nashville neighborhoods do you cover?', answer: 'All of Davidson County, including East Nashville, 12South, Sylvan Park, The Nations, Germantown, Green Hills, Donelson, Inglewood, Madison, Bellevue, Antioch and Old Hickory.' },
    ],
    guides: ['real-estate-photography-cost-nashville', 'twilight-real-estate-photos'],
  },
  {
    slug: 'franklin-brentwood',
    areaSlug: 'franklin-brentwood',
    name: 'Franklin & Brentwood',
    county: 'Williamson County',
    title: 'Real Estate Photographer Franklin & Brentwood',
    description: 'Real estate photography and listing video in Franklin, Brentwood, Nolensville, Spring Hill and Williamson County, TN: estate homes, acreage and new construction.',
    h1: 'Real estate photography in Franklin & Brentwood.',
    lead: 'Listing photos and walkthrough video for Williamson County homes, from historic downtown Franklin to Brentwood estates and new construction in Nolensville and Spring Hill.',
    towns: ['Franklin', 'Brentwood', 'Cool Springs', 'Nolensville', 'Spring Hill', 'Thompson’s Station', 'Leiper’s Fork', 'Fairview', 'College Grove', 'Arrington'],
    intro: [
      'Williamson County listings are often larger homes with a lot to show: outdoor living, finished basements, bonus rooms, acreage and views. Buyers expect the photos to match the price, and a thin or uneven set stands out quickly next to the competition.',
      'Shoots here are planned for size and light. Larger homes and properties with outbuildings are quoted to the property so there is time to do every space well, and exteriors are scheduled for the time of day that flatters the front of the home.',
    ],
    homeTypes: [
      { name: 'Estate homes and acreage', detail: 'Brentwood and Franklin homes on large lots, with pools, outdoor kitchens and long driveways. The set walks a buyer from the approach to the back lawn, with outdoor living given as much attention as the kitchen.' },
      { name: 'Master-planned neighborhoods', detail: 'Homes in planned communities with clubhouses, pools and trails. Community amenities are worth a few frames, because buyers are choosing the neighborhood as much as the house.' },
      { name: 'Historic homes', detail: 'Older homes near downtown Franklin with original millwork, porches and mature trees. The edit keeps the character and warmth while making rooms bright and true to color.' },
      { name: 'New construction', detail: 'New builds in Nolensville, Spring Hill, Thompson’s Station and Arrington. Shoots are booked after final cleaning and landscaping, so the home looks finished rather than freshly built.' },
      { name: 'Farms and rural properties', detail: 'Land around Leiper’s Fork, Fairview and College Grove, where barns, fencing, fields and the setting are part of what is for sale.' },
    ],
    tips: [
      { title: 'Plan for the size', detail: 'Homes over 2,500 square feet, and any barns, guest houses or pools, are quoted to the property. Mention them when you book so the visit is long enough to cover everything properly.' },
      { title: 'Outdoor living matters', detail: 'Turn on pool and landscape lighting, uncover furniture and grills, and clear pool equipment and toys. In this market, the patio photos often get as much attention as the kitchen.' },
      { title: 'Consider twilight', detail: 'Larger homes with lots of front windows and good landscape lighting are often worth a twilight exterior as the lead photo.' },
    ],
    faqs: [
      { question: 'Do you photograph large homes in Brentwood and Franklin?', answer: 'Yes. Homes over 2,500 square feet, acreage and outbuildings are quoted to the property, so there is enough time on site to photograph every space well.' },
      { question: 'Do you shoot new construction in Nolensville and Spring Hill?', answer: 'Yes. New builds and model homes photograph best after final cleaning and landscaping, so the shoot is booked for the week the home is truly finished.' },
      { question: 'Is there a travel fee for Williamson County?', answer: 'Franklin, Brentwood, Nolensville, Spring Hill and the rest of Williamson County are part of the regular service area. Any travel cost for properties farther out is confirmed before you book.' },
    ],
    guides: ['twilight-real-estate-photos', 'real-estate-video-worth-it'],
  },
  {
    slug: 'hendersonville-gallatin',
    areaSlug: 'hendersonville-gallatin',
    name: 'Hendersonville & Gallatin',
    county: 'Sumner County',
    title: 'Real Estate Photographer Hendersonville TN',
    description: 'Listing photos and walkthrough video in Hendersonville, Gallatin, Goodlettsville and Sumner County, TN, including Old Hickory Lake homes and new subdivisions.',
    h1: 'Real estate photography in Hendersonville & Gallatin.',
    lead: 'Listing photos and walkthrough video for Sumner County homes, from Old Hickory Lake properties to new subdivisions in Gallatin, Goodlettsville and White House.',
    towns: ['Hendersonville', 'Gallatin', 'Goodlettsville', 'White House', 'Millersville', 'Portland', 'Castalian Springs'],
    intro: [
      'In Sumner County, the lake changes everything. A home with water views or a dock needs photos that show the shoreline, the light on the water and how the house opens toward it, while a home in a new subdivision needs to stand out from similar houses on the same street.',
      'Shoots here are scheduled with the weather and the light in mind: calm, clear conditions for lake views, and the time of day that puts sun on the front of the home rather than behind it.',
    ],
    homeTypes: [
      { name: 'Lakefront and lake-view homes', detail: 'Homes on and near Old Hickory Lake, where the view is the headline. Windows are balanced so the water shows through, and the deck, dock and yard are photographed as the living spaces they are.' },
      { name: 'Established neighborhoods', detail: 'Family homes in Hendersonville and Goodlettsville with mature trees and updated interiors. The set shows the updates clearly and gives buyers a sense of the yard and the street.' },
      { name: 'New subdivisions', detail: 'New construction in Gallatin, White House and Millersville. Clean, consistent photos and a strong lead image help one home stand out from nearly identical neighbors.' },
      { name: 'Historic and small-town homes', detail: 'Older homes near downtown Gallatin and in Portland, where porches, original details and the small-town setting are part of the appeal.' },
      { name: 'Homes with land', detail: 'Properties with a few acres around Castalian Springs, Portland and the edges of Gallatin, where the yard, outbuildings and quiet setting are photographed along with the house.' },
    ],
    tips: [
      { title: 'Watch the forecast', detail: 'Lake views look their best on calm, clear days. If the weather turns, interiors can go ahead and the exteriors and views can be rescheduled.' },
      { title: 'Stage the outdoor spaces', detail: 'Clean off the deck and dock, set out cushions and put away boat covers, hoses and floats so the water side of the home looks ready to enjoy.' },
      { title: 'Lead with the view', detail: 'For a lake-view home, the best first photo is often from inside looking out, or from the deck, rather than the front of the house.' },
      { title: 'Stand out in a new subdivision', detail: 'When several similar homes are listed nearby, small things set one apart: fresh mulch, a staged porch, lights on in every room and a clean, bright lead photo.' },
    ],
    faqs: [
      { question: 'Do you photograph lake homes on Old Hickory Lake?', answer: 'Yes. Lakefront and lake-view homes are photographed to show the water, the views from inside and the deck, dock and yard, with exteriors scheduled for calm, clear weather.' },
      { question: 'Do you cover Goodlettsville and White House?', answer: 'Yes, along with Hendersonville, Gallatin, Millersville, Portland and the rest of Sumner County.' },
      { question: 'How fast are listing photos delivered in Sumner County?', answer: 'Standard delivery is within 48 hours of the shoot, and walkthrough video follows within three business days.' },
    ],
    guides: ['real-estate-video-worth-it', 'real-estate-photography-cost-nashville'],
  },
  {
    slug: 'murfreesboro-smyrna',
    areaSlug: 'murfreesboro-smyrna',
    name: 'Murfreesboro & Smyrna',
    county: 'Rutherford County',
    title: 'Real Estate Photographer Murfreesboro TN',
    description: 'Listing and new-construction photography and walkthrough video in Murfreesboro, Smyrna, La Vergne and Rutherford County, TN. From $275, delivered in 48 hours.',
    h1: 'Real estate photography in Murfreesboro & Smyrna.',
    lead: 'Listing, new-construction and model-home photography for agents and builders across Rutherford County, delivered MLS-ready within 48 hours.',
    towns: ['Murfreesboro', 'Smyrna', 'La Vergne', 'Rockvale', 'Eagleville', 'Christiana', 'Lascassas'],
    intro: [
      'Rutherford County has some of the busiest new-home markets around Nashville, which means a lot of similar listings competing for the same buyers. Clean, bright, consistent photos are what make one home look like the better choice in a page of search results.',
      'For agents, that means a strong set for every listing. For builders, it means model homes and finished specs photographed the same way every time, so a whole community looks consistent online.',
      'Shoots are scheduled around the finish line: once the home is cleaned, landscaped and staged, so it photographs as the finished product buyers will walk into.',
    ],
    homeTypes: [
      { name: 'New construction and spec homes', detail: 'New builds in growing neighborhoods around Murfreesboro, Smyrna, Rockvale and Eagleville. Booked after final cleaning and landscaping, with a consistent look across every home in a community.' },
      { name: 'Model homes', detail: 'Staged models photographed in detail, including finishes and options buyers will ask about, so the images can be used for the whole community’s marketing.' },
      { name: 'Established family homes', detail: 'Homes in older Murfreesboro, Smyrna and La Vergne neighborhoods, often with recent updates. The photos make those updates obvious and show the yard and layout clearly.' },
      { name: 'Homes near the downtown square', detail: 'Older homes near downtown Murfreesboro with character and mature trees, where the edit keeps the warmth while keeping rooms bright.' },
      { name: 'Townhomes and starter homes', detail: 'Townhomes and smaller single-family homes in Smyrna and La Vergne, often a first purchase. Bright photos and a clear sense of the layout help these listings compete on price and value.' },
    ],
    tips: [
      { title: 'Finish first', detail: 'Book new construction after the final clean, sod and landscaping. Bare dirt and construction tape make a finished home look unfinished.' },
      { title: 'Keep it consistent', detail: 'For builders with several homes, use the same photographer, angles and edit for every listing, so the community looks cohesive online.' },
      { title: 'Show the layout', detail: 'In neighborhoods with similar floor plans, photos that clearly show how rooms connect help buyers compare homes quickly.' },
      { title: 'Stage the model, then shoot it', detail: 'For model homes, finish staging, set out the small touches and turn on every light before the shoot. Those images often get reused for months across ads, brochures and the builder’s website.' },
    ],
    faqs: [
      { question: 'Do you work with builders in Rutherford County?', answer: 'Yes. Model homes and finished spec homes are photographed with a consistent look, so the images work across a whole community. Ask about scheduling for ongoing work.' },
      { question: 'Do you cover La Vergne and Smyrna?', answer: 'Yes, along with Murfreesboro, Rockvale, Eagleville, Christiana, Lascassas and the rest of Rutherford County.' },
      { question: 'When should new construction be photographed?', answer: 'After the final clean, sod and landscaping are done, and ideally after any model staging is in place. Photos taken too early make a finished home look unfinished.' },
      { question: 'How much are listing photos in Murfreesboro?', answer: 'Listing photos start at $275 for homes up to 2,500 square feet, with 25–35 edited images delivered within 48 hours. Photos plus a walkthrough video start at $650.' },
    ],
    guides: ['real-estate-photography-cost-nashville', 'real-estate-video-worth-it'],
  },
  {
    slug: 'mt-juliet-lebanon',
    areaSlug: 'mt-juliet-lebanon',
    name: 'Mt. Juliet & Lebanon',
    county: 'Wilson County',
    title: 'Real Estate Photographer Mt. Juliet TN',
    description: 'Listing photos and walkthrough video in Mt. Juliet, Lebanon, Hermitage, Donelson and Old Hickory, TN: new subdivisions, lake-area homes and acreage.',
    h1: 'Real estate photography in Mt. Juliet & Lebanon.',
    lead: 'Listing photos and walkthrough video for homes along the I-40 corridor east of Nashville, from Hermitage and Donelson to Mt. Juliet, Lebanon and Watertown.',
    towns: ['Mt. Juliet', 'Lebanon', 'Hermitage', 'Donelson', 'Old Hickory', 'Watertown'],
    intro: [
      'East of Nashville, listings run from new subdivisions in Mt. Juliet to homes near Percy Priest and Old Hickory lakes and acreage outside Lebanon and Watertown. Each needs a different approach, but all of them compete with newer homes for buyer attention.',
      'Shoots are planned around what the property does best: the layout and finishes of a new build, the outdoor space and water nearby for lake-area homes, and the land and setting for rural listings.',
      'Many agents here list homes in more than one town, so shoots can often be grouped on the same day to keep things moving.',
    ],
    homeTypes: [
      { name: 'New subdivisions', detail: 'Newer homes in Mt. Juliet and Lebanon neighborhoods, where clean, bright photos and a strong lead image help a listing stand out from similar homes nearby.' },
      { name: 'Lake-area homes', detail: 'Homes near Percy Priest Lake and Old Hickory Lake in Hermitage, Old Hickory and Mt. Juliet, with decks, yards and views worth featuring.' },
      { name: 'Established neighborhoods', detail: 'Ranch and two-story homes in Donelson and Hermitage, often renovated, where the photos need to show the updates and the flow of the main living spaces.' },
      { name: 'Acreage and rural homes', detail: 'Properties around Lebanon and Watertown where the land, outbuildings and quiet setting are a big part of the price.' },
      { name: 'Homes near historic Lebanon', detail: 'Older homes near the Lebanon square with porches, original details and established yards, where the edit keeps the character while making rooms bright and true to color.' },
    ],
    tips: [
      { title: 'Pair your listings', detail: 'If you have more than one listing east of the city, mention it when you book. Nearby shoots can often be scheduled back to back.' },
      { title: 'Show the land', detail: 'For acreage, tell the photographer which parts of the property matter most: the barn, the pond, the view or the fencing, so they are covered.' },
      { title: 'Highlight the updates', detail: 'In renovated homes, point out what is new before the shoot, so those rooms and details get the attention they deserve.' },
      { title: 'Get ahead of the weather', detail: 'Rural and lake-area exteriors depend on the sky. Interiors can go ahead in most weather, and exteriors can be rescheduled to a clearer day if needed.' },
    ],
    faqs: [
      { question: 'Do you cover Mt. Juliet, Lebanon and Hermitage?', answer: 'Yes, along with Donelson, Old Hickory and Watertown.' },
      { question: 'Do you photograph acreage and rural properties?', answer: 'Yes. Land, outbuildings and the setting are photographed along with the house. Larger properties are quoted to the property so there is enough time on site.' },
      { question: 'Do you photograph homes near Percy Priest Lake?', answer: 'Yes. Homes near Percy Priest and Old Hickory lakes are photographed to show the decks, yards and views, with exteriors scheduled for good weather.' },
      { question: 'Can you shoot two listings on the same day?', answer: 'Often, yes. If you have more than one listing east of Nashville, mention it when you book and the shoots can usually be scheduled back to back.' },
    ],
    guides: ['real-estate-photography-cost-nashville', 'twilight-real-estate-photos'],
  },
];

export const realEstateTownPath = (slug: string) => `/real-estate/${slug}`;
export const getRealEstateTown = (slug: string) => realEstateTowns.find((town) => town.slug === slug);
export const realEstateTownForArea = (areaSlug: string) => realEstateTowns.find((town) => town.areaSlug === areaSlug);
