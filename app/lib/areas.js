// Put the video a quote is about first in `videos`: the quote card renders right after it.
// Town pages at /areas/<slug>. Every entry needs its own footage, jobs and local
// notes: pages that only swap the town name are what Google treats as doorway pages.
// draft: true keeps a page viewable by URL but out of search, the hub, the footer
// and the sitemap. Remove it once the page has real footage.
export const AREAS = [
  {
    slug: "sedona",
    name: "Sedona",
    title: "Sedona Drone Photography, Video & Documentation",
    description: "Drone photo, video and 3D tours for Sedona listings, rentals and businesses, plus construction progress, land records and site maps. Part 107 certified and insured.",
    img: "/posters/montage.jpg",
    alt: "Red rock spire in Sedona, Arizona, filmed from a drone with the sun behind it",
    // Looping clips for the top of the page; img above stays the hub card and share image.
    clip: { src: "/brand-lift.mp4", poster: "/brand-lift-clinic.jpg", label: "Drone footage of a veterinary clinic in Sedona, Arizona" },
    card: "Vacation rentals, listings, local business and custom home builds in red rock country.",
    heading: "Sedona sells on the view. Show it.",
    intro: "From the ground, people see a building. From the air, they see where it sits: the road in, the neighborhood and the light over the valley. That works for a business, a listing or a build in progress.",
    jobsIntro: "For media, the job is getting the place and the view into the same story. For documentation, it's keeping people who can't visit every week up to date.",
    paths: {
      media: "Listings, vacation rentals, 3D tours, and finished clips for Sedona shops, clinics, hotels and galleries.",
      documentation: "Progress on custom homes and remodels, a record of the lot before work starts, and maps and 3D models of the site.",
    },
    jobs: [
      ["media", "Vacation rentals", "A brand video that sells the stay: the house, the light, the rocks behind it. Cut for your listing, your own site and social."],
      ["media", "Real estate & 3D tours", "Interiors, exteriors, aerials and a virtual tour, so a buyer from out of state understands where the house actually sits."],
      ["media", "Local business", "A bank of finished clips and photos of your building, your people and your part of town. It looks like Sedona, not like stock."],
      ["documentation", "Custom homes & remodels", "The same angles on every visit, so an owner who lives out of state can see what changed since last month."],
      ["documentation", "Hillside lots", "Slope, access, drainage and existing trees on record before anything moves."],
      ["documentation", "Maps & 3D models", "One overhead map of the whole site, or a 3D model you can turn around and look at from any side."],
    ],
    videos: [
      { id: "wDr9PoXZaMI", title: "Luxury Sedona Airbnb", meta: "Inspired Destinations", img: "https://i.ytimg.com/vi/wDr9PoXZaMI/maxresdefault.jpg" },
      { id: "Bsqh29oxDq8", title: "Sedona Aerial Reel", meta: "Sedona, AZ", img: "/posters/montage.jpg" },
    ],
    quote: { q: "He shot and edited content for both my Airbnbs and executed my vision to perfection.", by: "Grace, Inspired Destinations" },
    flyingTitle: "Sedona takes some planning",
    flying: [
      "The airport sits on a mesa in the middle of town, with jets and tour helicopters coming and going. I check every address against it before I promise a shot.",
      "Designated wilderness borders town on more than one side, and drones can't take off or land inside it. Knowing where those lines are decides which angles are possible.",
      "Red rock changes color by the hour. I plan the shoot around the light on your side of town, not just an open slot on the calendar.",
    ],
    faq: [
      { q: "Can you legally fly a drone at my Sedona property?", a: "Usually, yes. It depends on how close you are to the airport and to wilderness land. Send me the address and I'll tell you what's possible before you book." },
      { q: "Can you get the red rocks in the shot with my house?", a: "That's normally the goal. Send the address and I'll look at the direction the house faces, what's behind it and what time of day the light works." },
      { q: "Do you document construction in Sedona?", a: "Yes. One-time visits or a monthly schedule, with the same angles each time, plus maps and 3D models when the project needs them." },
    ],
  },
  {
    slug: "cottonwood",
    name: "Cottonwood",
    title: "Cottonwood AZ Drone Video, Photo & Mapping",
    description: "Drone and ground video, photo, event coverage and construction documentation in Cottonwood, Arizona. See work from the Verde Valley Fair and local businesses.",
    img: "/posters/fairthumbnail.jpg",
    alt: "Verde Valley Fair at night from above, with the Ferris wheel lit up, in Cottonwood, Arizona",
    card: "Events, local business content and job site documentation.",
    heading: "Cottonwood from every angle",
    intro: "Cottonwood is where a lot of the Verde Valley works, shops and shows up on a Saturday night. It's also where I've filmed the most variety: a county fair, a roofing crew, a clinic.",
    jobsIntro: "Some people need footage to post. Others need a record of a job. I do both here.",
    paths: {
      media: "Events, local business content, commercial buildings and listings around town.",
      documentation: "Progress updates, roof visuals, land records and site maps for builders, roofers and property owners.",
    },
    jobs: [
      ["media", "Events", "Crowds, rides and the whole grounds from above, plus the moments on the ground. Something to post this year and sell next year with."],
      ["media", "Local business", "Your crew, your work and your building on film. One shoot, then months of clips to pull from."],
      ["media", "Real estate", "Photos, video and 3D tours for homes, commercial buildings and land around town."],
      ["documentation", "Construction progress", "Dated photos and video from the same angles each visit, in one link the whole team can open."],
      ["documentation", "Roofs & hard-to-reach spots", "Close visuals of roofs and upper walls without setting a ladder."],
      ["documentation", "Land & site maps", "A clear overhead record of a parcel before work starts, then updated maps as it changes."],
    ],
    videos: [
      { id: "Bi9FKKsMyBI", title: "Verde Valley Fair 2026", meta: "FPV flyover", img: "/posters/fairthumbnail.jpg" },
      { id: "bNwrwLim6cA", title: "Choice Roofing", meta: "Brand video", img: "/posters/choice-roofing.jpg", vertical: true },
      { id: "BtMy19MHvlU", title: "Northern Arizona PT Clinic", meta: "Event reel", img: "/posters/narf.jpg" },
    ],
    quote: { q: "ALFA Drone Solutions did a fantastic job capturing all the excitement at this year's Verde Valley Fair!", by: "Michael Gilboy, Verde Valley Fair" },
    flyingTitle: "What to know about flying in Cottonwood",
    flying: [
      "Cottonwood has its own airport, close to homes and businesses. I check the location and watch for local traffic on every job.",
      "Dead Horse Ranch is a state park, so filming there with a drone takes a permit from the park. If your idea needs it, plan for some lead time.",
      "Flying at an event is about people first. The route, the takeoff spot and the timing get settled with the organizer before the gates open.",
    ],
    faq: [
      { q: "Can you film an event with a crowd?", a: "Yes. I plan the route and timing around the crowd with you ahead of the event, and use a sub-250g drone where it makes sense." },
      { q: "Do you do job site documentation in Cottonwood?", a: "Yes. One-time visits or a monthly schedule, with photos from the same angles each time and maps when you need them." },
    ],
  },
  {
    slug: "cornville",
    name: "Cornville",
    title: "Cornville AZ Drone Photography, Video & Mapping",
    description: "Drone photo, video and 3D tours for Cornville homes, vineyards and vacation rentals, plus land records, build progress and property maps.",
    img: "/posters/halliday-house.jpg",
    alt: "The Halliday House, a vacation rental in Cornville, Arizona, from above",
    card: "Rentals, acreage, vineyards, new builds and community events.",
    heading: "Show the whole property",
    intro: "A lot of what makes a Cornville property worth it sits behind the house: the creek, the trees, the land, the vines. From the road you'd never know. From the air it's all in one frame.",
    jobsIntro: "Selling it, renting it out or building on it, the bigger the property, the more a view from above helps.",
    paths: {
      media: "Homes, acreage, vacation rentals, vineyards and community events.",
      documentation: "Land records, new builds, barns and outbuildings, and maps of larger properties.",
    },
    jobs: [
      ["media", "Homes & acreage", "Aerials that show the creek, the outbuildings and the drive in. Interiors to match."],
      ["media", "Vacation rentals", "Guests are choosing the quiet and the setting. The video should start there."],
      ["media", "Vineyards & tasting rooms", "Rows, harvest, the patio at golden hour. Finished clips for your site, your wine club emails and social."],
      ["documentation", "Land before you build", "Access, drainage, treelines and existing structures, recorded before the first truck shows up."],
      ["documentation", "New builds & outbuildings", "Homes, shops and barns from the same angles until they're finished."],
      ["documentation", "Property maps", "One high-resolution overhead image of the whole place, useful for planning fences, roads and planting."],
    ],
    videos: [
      { id: "2xuluLFEzdo", title: "The Halliday House", meta: "Vacation rental", img: "/posters/halliday-house.jpg" },
      { id: "GIJsdV0fzwY", title: "Cornville Swap Meet", meta: "Event reel", img: "/posters/swapmeet.jpg", vertical: true },
    ],
    quote: { q: "We could tell that he takes great pride in what he does.", by: "Wendy Halliday, The Halliday House" },
    flyingTitle: "What to know about flying in Cornville",
    flying: [
      "Larger properties take more than one takeoff spot. A quick look at the map beforehand settles where I set up and how long the visit takes.",
      "Cottonwoods along the creek hide a lot of homes in summer and open up in winter. The season changes which shots are worth taking.",
      "Horses, dogs and livestock are part of the neighborhood. Tell me what's on the property and next door, and I'll plan the flight around them.",
    ],
    faq: [
      { q: "Can you show property boundaries on an aerial photo?", a: "I can add an approximate outline to help buyers picture the parcel. It's a visual aid for marketing, not a legal boundary." },
      { q: "How soon can you get to a Cornville property?", a: "Often within a few days. Send the address and your deadline and I'll give you a straight answer." },
    ],
  },
  {
    slug: "clarkdale",
    name: "Clarkdale",
    draft: true,
    title: "Clarkdale AZ Drone Photography, Video & Mapping",
    description: "Drone and ground photo, video, FPV and 3D tours in Clarkdale, Arizona, for historic homes, businesses, land and new construction.",
    card: "Historic homes, small business and new builds above the Verde.",
    heading: "Clarkdale has a story. Film it.",
    intro: "Clarkdale was built as a company town for the copper smelter, and you can still see the plan of it from the air: the park, the grid of homes, the river below and Mingus behind it.",
    jobsIntro: "Older homes, small businesses and new construction all sit within a few minutes of each other here.",
    paths: {
      media: "Historic homes, small businesses, listings and 3D tours.",
      documentation: "New builds, restoration work, land records and site maps.",
    },
    jobs: [
      ["media", "Historic homes", "Details from the ground, the block and the hills from the air, and a 3D tour for buyers who want to see the layout."],
      ["media", "Small business", "Clips and photos that show where you are and why people make the trip."],
      ["media", "Land for sale", "Access, terrain and views for a parcel that looks like nothing in a ground photo."],
      ["documentation", "New builds", "The parcel before anything moves, then progress from the same angles until it's finished."],
      ["documentation", "Restoration & exteriors", "Close visuals of roofs and upper walls on older buildings, before and after the work."],
      ["documentation", "Site maps", "One overhead map of the property, repeated as the site changes."],
    ],
    videos: [],
    flyingTitle: "What to know about flying in Clarkdale",
    flying: [
      "Tuzigoot is a national monument, and the National Park Service doesn't allow drones to launch, land or operate there. Properties nearby are fine to film, and I plan takeoff spots with that line in mind.",
      "The town steps down toward the Verde River, so height matters more than usual. A small change in altitude decides whether you see rooftops or the whole valley.",
    ],
    faq: [
      { q: "Can you film near Tuzigoot?", a: "Not from inside the monument. For a home or business nearby, send the address and I'll confirm what works." },
      { q: "Can one shoot cover Clarkdale and Cottonwood?", a: "Yes. They're next door to each other, so two locations in one trip is easy to plan." },
    ],
  },
];

export const LIVE_AREAS = AREAS.filter((a) => !a.draft);
export const getArea = (slug) => AREAS.find((a) => a.slug === slug);
