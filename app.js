const AS = {
  hero: "881e342ef3ba5697",
  statsHome: "6f4382bb523e0cb5",
  statsPeople: "c11ec118e7787ee2",
  statsAgent: "38ebb1de578bb210",
  opal: "ecf1326a187105c7",
  amber: "22fe92fbf0061be4",
  ivory: "acece7302a892120",
  crimson: "6af1642f084d9d3f",
  emerald: "ec05023d772c3071",
  sapphire: "1e2e2b49af9b5aa1",
  pearl: "9e73c226eacf6024",
  golden: "b03593ce9ad1378a",
  azure: "17a7b62adddfc43e",
  step: "881e342ef3ba5697",
  step2: "c11ec118e7787ee2",
  step3: "87acc81c0b524985",
  service1: "5f695eae99aee96f",
  service2: "57704ea349f1e04f",
  service3: "87acc81c0b524985",
  service4: "e6d059dc38d9b488",
  service5: "ae61d8116112daa8",
  amenity1: "3bd931d235e1f1fd",
  amenity2: "8c911afa09b5a24a",
  amenity3: "fc821623c268c7b1",
  amenity4: "9dbd9fb996eb95c5",
  amenity5: "7ddfcd5fed53b41b",
  amenity6: "45eaf03fc484b5f1",
  amenity7: "910d406cfc417da3",
  blog1: "78e568b1c49dfac3",
  blog2: "9e73c226eacf6024",
  blog3: "b03593ce9ad1378a",
  blog4: "17a7b62adddfc43e",
  blog5: "ec05023d772c3071",
  blog6: "acece7302a892120",
  cta: "11dda7a3995a42cd",
  quote: "89742d0bb6d5e9e3",
  agent1: "87acc81c0b524985",
  agent2: "5f695eae99aee96f",
  agent3: "57704ea349f1e04f",
  agent4: "ae61d8116112daa8",
  article: "78e568b1c49dfac3",
  sideA: "1fd43f111eb09890",
  sideB: "3b0e6a69b82ada2a"
};
const img = (key, alt, cls) => '<img src="/assets/' + AS[key] + '.avif" alt="' + (alt || "") + '"' + (cls ? ' class="' + cls + '"' : "") + '>';
const brand = '<a class="brand" href="/" aria-label="Manora home"><span class="brand-symbol"></span><span>Manora</span></a>';
const properties = [
  { slug: "opal-gardens",    title: "Opal Gardens",    state: "For Rent", description: "A stylish leased apartment offering modern finishes, a private balcony, and a lively, well-connected city location.", beds: 3, baths: 3, size: "3,500", photo: "opal",     price: "₦18,000,000 / yr",   priceNum: 18000000,   year: "2022", location: "Lagos",         agent: "Chidi Eze",      role: "Leasing Specialist" },
  { slug: "amber-retreat",   title: "Amber Retreat",   state: "For Sale", description: "A charming family home offering comfortable interiors, a private garden, and a peaceful, well-connected neighborhood setting.", beds: 4, baths: 4, size: "4,200", photo: "amber",    price: "₦850,000,000.00",  priceNum: 850000000,  year: "2021", location: "Abuja",         agent: "Amara Okonkwo",  role: "Property Consultant" },
  { slug: "ivory-court",     title: "Ivory Court",     state: "For Sale", description: "An exceptional signature estate offering unmatched scale, striking architecture, and resort-style amenities for discerning global buyers.", beds: 7, baths: 8, size: "9,600", photo: "ivory",    price: "₦3,200,000,000.00", priceNum: 3200000000, year: "2024", location: "Lagos",         agent: "Adebayo Okafor", role: "Senior Advisor" },
  { slug: "crimson-heights", title: "Crimson Heights", state: "For Rent", description: "A refined leased apartment offering modern comfort, skyline views, and effortless access to the business district.", beds: 3, baths: 4, size: "3,900", photo: "crimson",  price: "₦24,000,000 / yr",   priceNum: 24000000,   year: "2023", location: "Port Harcourt", agent: "Funmi Adeleke",  role: "Sales Director" },
  { slug: "emerald-villa",   title: "Emerald Villa",   state: "For Sale", description: "A serene coastal villa offering relaxed luxury, private gardens, and effortless indoor-outdoor living for growing families.", beds: 4, baths: 5, size: "4,800", photo: "emerald",  price: "₦1,450,000,000.00", priceNum: 1450000000, year: "2020", location: "Calabar",       agent: "Ngozi Adeyemi",  role: "Senior Advisor" },
  { slug: "sapphire-estate", title: "Sapphire Estate", state: "For Sale", description: "A prestigious estate with grand proportions, refined craftsmanship, and expansive grounds designed for elegant family living.", beds: 5, baths: 6, size: "7,000", photo: "sapphire", price: "₦2,800,000,000.00", priceNum: 2800000000, year: "2024", location: "Abuja",         agent: "Emeka Nwosu",    role: "Property Consultant" },
  { slug: "pearl-residence", title: "Pearl Residence", state: "For Rent", description: "An elegant leased residence offering refined comfort, private gardens, and a peaceful retreat close to downtown.", beds: 4, baths: 5, size: "5,200", photo: "pearl",    price: "₦28,000,000 / yr",   priceNum: 28000000,   year: "2022", location: "Lagos",         agent: "Amara Okonkwo",  role: "Property Consultant" },
  { slug: "golden-terrace",  title: "Golden Terrace",  state: "For Sale", description: "A grand residence combining bold contemporary design with expansive terraces, refined interiors, and breathtaking skyline views.", beds: 6, baths: 7, size: "8,100", photo: "golden",   price: "₦4,500,000,000.00", priceNum: 4500000000, year: "2023", location: "Lagos",         agent: "Adebayo Okafor", role: "Senior Advisor" },
  { slug: "azure-horizon",   title: "Azure Horizon",   state: "For Sale", description: "A striking waterfront residence blending modern architecture with timeless elegance, panoramic sea views, and luxury living.", beds: 5, baths: 6, size: "6,400", photo: "azure",    price: "₦1,850,000,000.00", priceNum: 1850000000, year: "2024", location: "Uyo",           agent: "Chidi Eze",      role: "Leasing Specialist" }
];

const blogs = [
  { slug: "simple-home-staging-tips-that-sell", title: "Simple home staging tips that sell", date: "Jul 15, 2026", read: "5 min read", image: "blog1", summary: "Thoughtful staging helps buyers picture themselves at home, often speeding up sales and improving final offers." },
  { slug: "how-to-choose-the-right-neighborhood", title: "How to choose the right neighborhood", date: "Jul 15, 2026", read: "5 min read", image: "blog2", summary: "A practical guide to finding the right community, location, and everyday rhythm for your next home." },
  { slug: "smart-home-technology-redefining-luxury-living", title: "Smart home technology redefining luxury living", date: "Jul 15, 2026", read: "6 min read", image: "blog3", summary: "Discover how thoughtful technology makes modern homes more comfortable, efficient, and intuitive." },
  { slug: "renting-versus-buying-what-makes-sense", title: "Renting versus buying: what makes sense", date: "Jul 15, 2026", read: "7 min read", image: "blog4", summary: "Compare the costs, flexibility, and long-term benefits before choosing your next move." },
  { slug: "interior-design-trends-shaping-luxury-homes", title: "Interior design trends shaping luxury homes", date: "Jul 15, 2026", read: "6 min read", image: "blog5", summary: "Explore the design details bringing warmth, balance, and lasting character to premium homes." },
  { slug: "why-waterfront-homes-hold-their-value", title: "Why waterfront homes hold their value", date: "Jul 15, 2026", read: "6 min read", image: "blog6", summary: "A closer look at the enduring appeal of waterfront property and the qualities buyers value most." }
];
const faqs = [
  ["How do I schedule a property viewing?", "Simply browse our listings, select a property you really like, and book a viewing directly through our website or agent."],
  ["What documents do I need to buy?", "You will generally need a valid ID, proof of funds or financing, and the documents required for your location. Our team can guide you through every step."],
  ["Can I rent instead of buying a property?", "Yes. Explore our rental listings or speak with one of our agents to find a home that fits your needs and timeline."],
  ["How long does the buying process take?", "The timeline depends on the property, financing, and local requirements. An agent will keep you informed from offer to handover."],
  ["Do you offer support after purchase?", "Our team remains available after closing to answer questions and connect you with trusted local services."],
  ["Are your listings verified before publishing?", "Every listing is reviewed by our team to ensure the information is complete and the property is represented clearly."]
];
function getPath() {
  let p = location.pathname.replace(/\/index\.html$/, "");
  p = p.replace(/\/+$/, "");
  return p || "/";
}
let path = getPath();
const app = document.getElementById("app");

function header() {
  return '<header class="site-header"><div class="nav-left"><button class="icon-button menu-toggle" aria-label="Open menu" data-menu><span>☰</span></button><nav class="nav-links"><a href="/about-us/">About us</a><a href="/properties/">Properties</a><a href="/agents/">Agents</a><a href="/#Services">Services</a></nav></div>' + brand + '<div class="nav-right"><button class="icon-button" aria-label="Search" data-search><span class="search-icon"></span></button><a class="button" href="/contact-us/">Contact us</a></div></header>';
}
function sectionHeading(label, title, sub) {
  return '<div class="heading-block reveal"><p class="section-label">' + label + '</p><h2 class="section-title">' + title + '</h2>' + (sub ? '<p class="section-subtitle">' + sub + '</p>' : "") + '</div>';
}
function stats() {
  return '<div class="stats-grid">' +
    '<div class="stat-card reveal">' + img("statsHome", "Contemporary residence") + '<div class="stat-copy"><div class="stat-number" data-count-target="975" data-count-suffix=" +">0 +</div><div class="stat-caption">Properties sold</div></div></div>' +
    '<div class="stat-card reveal">' + img("statsPeople", "Happy homeowners") + '<div class="stat-copy"><div class="stat-number" data-count-target="85" data-count-suffix=" %">0 %</div><div class="stat-caption">Satisfaction rate</div></div></div>' +
    '<div class="stat-card reveal">' + img("statsAgent", "Manora property expert") + '<div class="stat-copy"><div class="stat-number" data-count-target="120" data-count-suffix=" +">0 +</div><div class="stat-caption">Expert agents</div></div></div></div>';
}
function hero(title, copy, label, imageKey, extra) {
  const video = imageKey === "hero" ? '<video class="hero-video" autoplay muted loop playsinline poster="/assets/' + AS.hero + '.avif"><source src="https://framerusercontent.com/assets/74fa2y6JMeKyn8eRu8pPGdo44.mp4" type="video/mp4"></video>' : "";
  const isHome = path === "/" || path === "/index.html";
  return '<div class="page-hero' + (isHome ? ' home-hero-wrap' : '') + '"><section class="hero' + (isHome ? ' home-hero' : '') + '" style="--hero-image:url(/assets/' + AS[imageKey || "hero"] + '.avif)">' + video + '<div class="hero-inner"><span class="eyebrow">' + label + '</span><h1>' + title + '</h1><p class="hero-copy">' + copy + '</p><div class="button-row"><a class="button" href="/contact-us/">Contact us</a><a class="button button-light" href="/#Services">What we do</a></div></div>' + (extra || "") + '</section></div>';
}
function propertyCard(item) {
  return '<a class="property-card reveal" data-property="' + item.state.toLowerCase().replace("for ", "") + '" href="/properties/' + item.slug + '/"><div class="property-image">' + img(item.photo, item.title) + '<span class="status">' + item.state + '</span></div><div class="property-body"><h3>' + item.title + '</h3><p>' + item.description + '</p><div class="property-meta"><span aria-label="' + item.beds + ' bedrooms" title="Bedrooms"><svg class="property-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/><path d="M6 12h12"/></svg>' + item.beds + '</span><span aria-label="' + item.baths + ' bathrooms" title="Bathrooms"><svg class="property-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h18v2a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6v-2Z"/><path d="M5 12V5a2 2 0 0 1 4 0v1"/><path d="M7 20v2M17 20v2"/></svg>' + item.baths + '</span><span aria-label="' + item.size + ' square feet" title="Floor area"><svg class="property-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="1"/><path d="M8 4v4M13 4v3M18 4v4M3 10h3M3 15h5"/></svg>' + item.size + ' SQ.FT</span></div></div></a>';
}
function propertyFilterWidget(idPrefix) {
  idPrefix = idPrefix || "prop";
  const icoChevron = '<svg width="12" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg>';
  const icoReset = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>';
  return (
    '<div class="property-filter-card reveal" data-filter-card="' + idPrefix + '">' +
      '<div class="prop-filter-grid">' +
        '<div class="prop-filter-field">' +
          '<label class="prop-filter-label" for="' + idPrefix + '-type">Looking for</label>' +
          '<div class="prop-filter-control">' +
            '<input type="text" id="' + idPrefix + '-type" class="prop-filter-input" placeholder="Enter type or keyword" data-filter-type autocomplete="off">' +
          '</div>' +
        '</div>' +
        '<div class="prop-filter-field">' +
          '<label class="prop-filter-label" for="' + idPrefix + '-price">Price</label>' +
          '<div class="prop-filter-control prop-filter-select-wrap">' +
            '<select id="' + idPrefix + '-price" class="prop-filter-select" data-filter-price aria-label="Filter by price">' +
              '<option value="all">Price (Any)</option>' +
              '<option value="1m-10m">₦1M – ₦10M</option>' +
              '<option value="10m-30m">₦10M – ₦30M</option>' +
              '<option value="30m-60m">₦30M – ₦60M</option>' +
              '<option value="60m-100m">₦60M – ₦100M</option>' +
              '<option value="100m-250m">₦100M – ₦250M</option>' +
              '<option value="250m-500m">₦250M – ₦500M</option>' +
              '<option value="500m-750m">₦500M – ₦750M</option>' +
              '<option value="750m-1b">₦750M – ₦1 Billion</option>' +
              '<option value="1b-2b">₦1 Billion – ₦2 Billion</option>' +
              '<option value="2b-3.5b">₦2 Billion – ₦3.5 Billion</option>' +
              '<option value="3.5b-5b">₦3.5 Billion – ₦5 Billion</option>' +
              '<option value="5b-7b">₦5 Billion – ₦7 Billion</option>' +
              '<option value="7b-10b">₦7 Billion – ₦10 Billion</option>' +
              '<option value="over-10b">₦10 Billion+</option>' +
            '</select>' +
            '<span class="prop-filter-chevron" aria-hidden="true">' + icoChevron + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="prop-filter-field">' +
          '<label class="prop-filter-label" for="' + idPrefix + '-location">Locations</label>' +
          '<div class="prop-filter-control prop-filter-select-wrap">' +
            '<select id="' + idPrefix + '-location" class="prop-filter-select" data-filter-location aria-label="Filter by location">' +
              '<option value="all">Location (All)</option>' +
              '<option value="Lagos">Lagos</option>' +
              '<option value="Abuja">Abuja</option>' +
              '<option value="Port Harcourt">Port Harcourt</option>' +
              '<option value="Ibadan">Ibadan</option>' +
              '<option value="Enugu">Enugu</option>' +
              '<option value="Calabar">Calabar</option>' +
              '<option value="Benin City">Benin City</option>' +
              '<option value="Uyo">Uyo</option>' +
              '<option value="Kano">Kano</option>' +
              '<option value="Warri">Warri</option>' +
            '</select>' +
            '<span class="prop-filter-chevron" aria-hidden="true">' + icoChevron + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="prop-filter-field">' +
          '<label class="prop-filter-label" for="' + idPrefix + '-rooms">Number of rooms</label>' +
          '<div class="prop-filter-control prop-filter-select-wrap">' +
            '<select id="' + idPrefix + '-rooms" class="prop-filter-select" data-filter-rooms aria-label="Filter by number of rooms">' +
              '<option value="all">Number of rooms</option>' +
              '<option value="2">2 Bed rooms</option>' +
              '<option value="3">3 Bed rooms</option>' +
              '<option value="4">4 Bed rooms</option>' +
              '<option value="5">5+ Bed rooms</option>' +
              '<option value="6">6+ Bed rooms</option>' +
            '</select>' +
            '<span class="prop-filter-chevron" aria-hidden="true">' + icoChevron + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="prop-filter-bottom">' +
        '<button type="button" class="prop-filter-reset-btn" data-reset-btn title="Reset all filters">' +
          icoReset +
          '<span>Reset filters</span>' +
        '</button>' +
        '<div class="prop-filter-active-chips" data-active-chips></div>' +
      '</div>' +
    '</div>'
  );
}
function propertiesSection(items, heading) {
  return '<section class="section" id="Properties"><div class="section-heading reveal"><div><p class="section-label">Properties</p><h2 class="section-title">' + (heading || 'Find our <em>understated</em><br>luxury residences') + '</h2></div><a class="button button-outline" href="/properties/">View all properties <span>↗</span></a></div>' +
    propertyFilterWidget("home-filter") +
    '<div class="properties-grid" id="home-grid">' + items.map(propertyCard).join("") + '</div></section>';
}
function stepsSection() {
  return '<section class="section tight">' + sectionHeading("How it works", 'Learn our <em>simple</em> proven<br>approach', "") + '<div class="step-tabs reveal">' + [0,1,2].map((n) => '<button class="step-tab ' + (n === 0 ? "active" : "") + '" data-step="' + n + '">Step 0' + (n + 1) + '</button>').join("") + '</div><div class="steps-wrap reveal"><div class="steps-photo">' + img("step", "A welcoming neighborhood") + '</div><div class="steps-panel"><span class="eyebrow">Step 01</span><h3>Search <em>properties</em></h3><p>Browse our carefully curated collection of fully verified listings, filter easily by location, price range, and size, and shortlist homes matching your exact needs.</p><div class="features-title">Features Included:</div><div class="included"><span>Smart Filters</span><span>Verified Listings</span><span>Instant Results</span></div></div></div></section>';
}
function servicesSection() {
  const items = [
    { key: "service1", first: "Property", second: "sales", alt: "Property sales" },
    { key: "service2", first: "Property", second: "rentals", alt: "Property rentals" },
    { key: "service3", first: "Market", second: "valuation", alt: "Market valuation" },
    { key: "service4", first: "Legal", second: "assistance", alt: "Legal assistance" },
    { key: "service5", first: "Property", second: "management", alt: "Property management" }
  ];
  return '<section class="section services-section" id="Services">' +
    sectionHeading("Services", 'See our <em>complete</em><br>range offered', "") +
    '<div class="services-stage reveal" data-services-stage>' +
      '<div class="services-track" data-services-track>' +
        items.map((x, i) =>
          '<div class="service-item" data-service-index="' + i + '" data-offset="' + (((i - 1 + 7) % 5) - 2) + '">' +
            '<div class="service-pill">' +
              img(x.key, x.alt) +
            '</div>' +
            '<div class="service-title">' + x.first + ' <em>' + x.second + '</em></div>' +
          '</div>'
        ).join("") +
      '</div>' +
      '<button class="service-arrow prev" data-service-arrow="prev" aria-label="Previous service">' +
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>' +
      '</button>' +
      '<button class="service-arrow next" data-service-arrow="next" aria-label="Next service">' +
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>' +
      '</button>' +
    '</div>' +
  '</section>';
}

function reviewsSection() {
  const reviews = [
    {
      name: "Marcus & Elena Vance",
      role: "Penthouse Owners, Berlin",
      avatar: "/assets/review-avatar-1.jpg",
      quote: "“Working with Manora was an effortless experience from our very first consultation. Their advisors found us a rare off-market penthouse overlooking the Tiergarten, negotiating every detail with exceptional poise, transparency, and discretion.”"
    },
    {
      name: "Sarah Mitchell",
      role: "Private Villa Owner, Zurich",
      avatar: "/assets/review-avatar-2.jpg",
      quote: "“The team’s architectural knowledge and curated portfolio are second to none. They took the time to understand exactly how our family lives, guiding us toward a hillside sanctuary that exceeded every expectation.”"
    },
    {
      name: "David Sterling",
      role: "Private Investor, London & Dubai",
      avatar: "/assets/review-avatar-3.jpg",
      quote: "“Manora operates with the precision of a family office and the refined taste of an elite design studio. Their valuation insights and prime location access made acquiring our Mediterranean estates remarkably seamless.”"
    },
    {
      name: "Amara & Julian Croft",
      role: "Coastal Estate Owners, Cascais",
      avatar: "/assets/review-avatar-4.jpg",
      quote: "“From private architectural walkthroughs to final handover, Manora’s attention to detail and personal dedication were extraordinary. They have set a completely new standard for luxury real estate.”"
    }
  ];

  const current = 0;
  const prevIdx = 3;
  const nextIdx = 1;

  return '<section class="section reviews-section" id="Reviews" data-reviews-section>' +
    '<div class="reviews-header reveal">' +
      '<p class="section-label">Testimonials</p>' +
      '<h2 class="section-title">What our <em>clients</em><br>say about Manora</h2>' +
    '</div>' +
    '<div class="reviews-avatars-row reveal">' +
      '<button class="review-avatar-btn prev-avatar" data-review-nav="prev" aria-label="Previous: ' + reviews[prevIdx].name + '">' +
        '<img src="' + reviews[prevIdx].avatar + '" alt="' + reviews[prevIdx].name + '" />' +
      '</button>' +
      '<div class="review-avatar-wrap active-avatar">' +
        '<img src="' + reviews[current].avatar + '" alt="' + reviews[current].name + '" data-review-avatar="active" />' +
      '</div>' +
      '<button class="review-avatar-btn next-avatar" data-review-nav="next" aria-label="Next: ' + reviews[nextIdx].name + '">' +
        '<img src="' + reviews[nextIdx].avatar + '" alt="' + reviews[nextIdx].name + '" />' +
      '</button>' +
    '</div>' +
    '<div class="reviews-content-wrap reveal">' +
      '<button class="review-arrow-btn prev" data-review-arrow="prev" aria-label="Previous review">' +
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>' +
      '</button>' +
      '<div class="review-body" data-review-body>' +
        '<blockquote class="review-quote" data-review-quote>' + reviews[current].quote + '</blockquote>' +
        '<div class="review-author">' +
          '<h4 class="review-name" data-review-name>' + reviews[current].name + '</h4>' +
          '<p class="review-role" data-review-role>' + reviews[current].role + '</p>' +
        '</div>' +
      '</div>' +
      '<button class="review-arrow-btn next" data-review-arrow="next" aria-label="Next review">' +
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>' +
      '</button>' +
    '</div>' +
  '</section>';
}

function blogCard(item) {
  return '<a class="blog-card reveal" href="/blogs/' + item.slug + '/"><div class="blog-image">' + img(item.image, item.title) + '</div><div class="blog-card-body"><div class="blog-meta"><span>' + item.date + '</span><span>' + item.read + '</span></div><h3>' + item.title + '</h3><span class="read-more">Read article &nbsp;↗</span></div></a>';
}
function homeBlogSection(items) {
  const featured = items[0];
  const rest = items.slice(1, 4);
  return '<section class="section home-blog-section">' +
    '<div class="home-blog-header reveal">' +
      '<p class="section-label">Blogs</p>' +
      '<h2 class="section-title">Read our <em>latest</em><br>Property insights</h2>' +
    '</div>' +
    '<div class="home-blog-layout">' +
      '<a class="blog-featured-card reveal" href="/blogs/' + featured.slug + '/">' +
        img(featured.image, featured.title) +
        '<div class="blog-featured-overlay"></div>' +
        '<div class="blog-featured-content">' +
          '<div class="blog-featured-meta">' + featured.date + ' &nbsp;•&nbsp; ' + featured.read + '</div>' +
          '<h3>' + featured.title + '</h3>' +
        '</div>' +
      '</a>' +
      '<div class="blog-list-cards">' +
        rest.map((item) =>
          '<a class="blog-row-card reveal" href="/blogs/' + item.slug + '/">' +
            '<div class="blog-row-info">' +
              '<div class="blog-row-meta">' + item.date + ' &nbsp;•&nbsp; ' + item.read + '</div>' +
              '<h3>' + item.title + '</h3>' +
            '</div>' +
            '<div class="blog-row-thumb">' +
              img(item.image, item.title) +
            '</div>' +
          '</a>'
        ).join("") +
      '</div>' +
    '</div>' +
  '</section>';
}
function blogSection(items, title) {
  return '<section class="section"><div class="section-heading reveal"><div><p class="section-label">Blogs</p><h2 class="section-title">' + (title || 'Read our latest <em>property</em><br>insights') + '</h2></div><a class="button button-outline" href="/blogs/">View all articles <span>↗</span></a></div><div class="blogs-grid">' + items.map(blogCard).join("") + '</div></section>';
}
function faqSection() {
  return '<section class="section faq-section" id="FAQ">' +
    '<div class="faq-container">' +
      '<div class="faq-header reveal">' +
        '<p class="section-label">FAQ\'s</p>' +
        '<h2 class="section-title">Find what <em>you’re</em><br>curious about</h2>' +
      '</div>' +
      '<div class="faq-list">' +
        faqs.map((item, i) =>
          '<div class="faq-item reveal ' + (i === 0 ? "open" : "") + '">' +
            '<button class="faq-question" aria-expanded="' + (i === 0 ? "true" : "false") + '">' +
              '<span class="faq-title">' + item[0] + '</span>' +
              '<span class="faq-icon" aria-hidden="true">' +
                '<svg class="faq-icon-svg" viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.6" stroke-linecap="round">' +
                  '<line class="faq-icon-h" x1="5" y1="12" x2="19" y2="12"></line>' +
                  '<line class="faq-icon-v" x1="12" y1="5" x2="12" y2="19"></line>' +
                '</svg>' +
              '</span>' +
            '</button>' +
            '<div class="faq-answer">' +
              '<div class="faq-answer-inner">' +
                '<p>' + item[1] + '</p>' +
              '</div>' +
            '</div>' +
          '</div>'
        ).join("") +
      '</div>' +
    '</div>' +
  '</section>';
}
function ctaSection() {
  return '<section class="cta-section">' +
    '<div class="cta-card reveal" style="--cta-image:url(/assets/cta-bg.png)">' +
      '<img class="cta-building cta-building-left" ' +
        'src="/assets/cta-building-left.png" ' +
        'srcset="https://framerusercontent.com/images/kxMhwRKnyvjssfYnGq4Ay7Lkerk.png?scale-down-to=512&width=745&height=678 512w, https://framerusercontent.com/images/kxMhwRKnyvjssfYnGq4Ay7Lkerk.png?width=745&height=678 745w" ' +
        'sizes="(max-width: 768px) 40vw, 360px" ' +
        'alt="Modern architectural villa" aria-hidden="true" loading="lazy">' +
      '<img class="cta-building cta-building-right" ' +
        'src="/assets/cta-building-right.png" ' +
        'srcset="https://framerusercontent.com/images/8fbaFjSrMxylhDKJoC9hUOQ4iM0.png?scale-down-to=512&width=745&height=678 512w, https://framerusercontent.com/images/8fbaFjSrMxylhDKJoC9hUOQ4iM0.png?width=745&height=678 745w" ' +
        'sizes="(max-width: 768px) 40vw, 360px" ' +
        'alt="Modern architectural residence" aria-hidden="true" loading="lazy">' +
      '<div class="cta-copy">' +
        '<p class="section-label cta-label">Get started</p>' +
        '<h2 class="section-title cta-title">Start your <em>property</em><br>search today</h2>' +
        '<p class="cta-desc">Connect with our expert agents today and take<br class="cta-break"> the first step toward owning your dream property.</p>' +
        '<div class="cta-actions">' +
          '<a class="button cta-btn-contact" href="/contact-us/">Contact us</a>' +
          '<a class="button button-light cta-btn-what" href="/#Services">What we do</a>' +
        '</div>' +
      '</div>' +
    '</div>' +
  '</section>';
}
function footer() {
  return '<footer class="site-footer"><div class="footer-main reveal"><div class="footer-brand">' + brand + '<p>A premium real estate template designed for effortless property discovery and lasting client success.</p><a class="button button-outline" href="/contact-us/">Contact us <span>↗</span></a></div><div class="footer-col"><h4>Quick Links</h4><div class="footer-links"><a href="/">Home</a><a href="/about-us/">About us</a><a href="/properties/">Properties</a><a href="/agents/">Agents</a><a href="/#Services">Services</a><a href="/contact-us/">Contact us</a><a href="/404/">Error 404</a></div></div><div class="footer-col"><h4>CMS Pages</h4><div class="footer-links"><a href="/properties/">Properties</a><a href="/blogs/">Blogs</a></div></div><div class="footer-col"><h4>Get In Touch</h4><div class="footer-links"><a href="mailto:hellomanora@gmail.com">hellomanora@gmail.com</a><a href="tel:+001234567890">+001 234 567 890</a><a href="https://maps.google.com/?q=Berlin+Germany">Berlin, Germany</a></div></div><div class="footer-col"><h4>Social Links</h4><div class="footer-links"><a href="https://facebook.com/">Facebook</a><a href="https://instagram.com/">Instagram</a><a href="https://linkedin.com/">Linkedin</a><a href="https://youtube.com/">Youtube</a><a href="https://tiktok.com/">Tiktok</a></div></div></div><div class="footer-bottom"><span>© 2025 Manora. All rights reserved.</span><span>Built with care · Template by <a href="https://x.com/SiteHausX">Sitehaus</a></span></div></footer>';
}
function home() {
  return hero('Explore your <em>dream</em><br>property today', 'Discover thoughtfully designed homes that suit your lifestyle and future plans effortlessly.', 'Top rated — Real estate agency', "hero", '<div class="hero-features"><span class="hero-feature">Premium Listings</span><span class="hero-feature">Trusted Agents</span><span class="hero-feature">Prime Locations</span><span class="hero-feature">Instant Booking</span></div>') +
    '<main class="page-wrap"><section class="section intro-section"><div class="intro-header reveal"><p class="section-label">Introduction</p><h2 class="section-title intro-title">We’re redefining modern living<br class="intro-break"> through thoughtfully designed<br class="intro-break"> spaces that <em>blend</em> timeless elegance<br class="intro-break"> with effortless comfort every day</h2></div>' + stats() + '</section>' +
    propertiesSection(properties.slice(0,6)) + reviewsSection() + servicesSection() + stepsSection() +
    homeBlogSection(blogs.slice(0,4)) + faqSection() + ctaSection() + footer() + '</main>';
}
/* ── Agent Data ─────────────────────────────────────────────────────────── */
const agents = [
  { name: "Adebayo Okafor", slug: "adebayo-okafor", role: "Senior Advisor",      years: "12+ years", sales: "340 sales", location: "Lagos, Nigeria",         email: "adebayo@manora.com", phone: "+234 801 234 5678", photo: "/assets/ng-agent-1.jpg" },
  { name: "Amara Okonkwo",  slug: "amara-okonkwo",  role: "Property Consultant", years: "8+ years",  sales: "215 sales", location: "Abuja, Nigeria",         email: "amara@manora.com",   phone: "+234 802 345 6789", photo: "/assets/ng-agent-2.jpg" },
  { name: "Chidi Eze",      slug: "chidi-eze",      role: "Leasing Specialist",  years: "6+ years",  sales: "180 sales", location: "Lagos, Nigeria",         email: "chidi@manora.com",   phone: "+234 803 456 7890", photo: "/assets/ng-agent-3.jpg" },
  { name: "Ngozi Adeyemi",  slug: "ngozi-adeyemi",  role: "Senior Advisor",      years: "10+ years", sales: "290 sales", location: "Port Harcourt, Nigeria", email: "ngozi@manora.com",   phone: "+234 804 567 8901", photo: "/assets/ng-agent-4.jpg" },
  { name: "Emeka Nwosu",    slug: "emeka-nwosu",    role: "Property Consultant", years: "7+ years",  sales: "165 sales", location: "Ibadan, Nigeria",        email: "emeka@manora.com",   phone: "+234 805 678 9012", photo: "/assets/ng-agent-5.jpg" },
  { name: "Funmi Adeleke",  slug: "funmi-adeleke",  role: "Sales Director",      years: "14+ years", sales: "410 sales", location: "Lagos, Nigeria",         email: "funmi@manora.com",   phone: "+234 806 789 0123", photo: "/assets/ng-agent-6.jpg" }
];

/* ── Agent Card (new horizontal layout) ─────────────────────────────────── */
function agentCard(a) {
  const icoLocation = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';
  const icoEmail    = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>';
  const icoPhone    = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 12a19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 3 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 5.99 5.99l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16z"/></svg>';
  return (
    '<article class="agent-card reveal">' +
      '<div class="agent-portrait-col">' +
        '<div class="agent-portrait-wrap">' +
          '<img src="' + a.photo + '" alt="' + a.name + '" loading="lazy">' +
        '</div>' +
      '</div>' +
      '<div class="agent-details-col">' +
        '<h3 class="agent-name">' + a.name + '</h3>' +
        '<ul class="agent-contact-list">' +
          '<li>' + icoLocation + '<span>' + a.location + '</span></li>' +
          '<li>' + icoEmail    + '<a href="mailto:' + a.email + '">' + a.email + '</a></li>' +
          '<li>' + icoPhone    + '<a href="tel:' + a.phone.replace(/\s/g, '') + '">' + a.phone + '</a></li>' +
        '</ul>' +
        '<a class="button button-outline agent-listings-btn" href="/agents/' + a.slug + '/">View listings <span>↗</span></a>' +
      '</div>' +
    '</article>'
  );
}

/* ── Agent Listings Page (Single Agent Template) ─────────────────────────── */
function agentListings(a) {
  const agentProps = properties.filter((p) => p.agent === a.name);
  const hasProps = agentProps.length > 0;
  const icoLocation = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';
  const icoEmail    = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>';
  const icoPhone    = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 12a19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 3 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 5.99 5.99l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16z"/></svg>';
  return (
    '<main class="page-wrap">' +
    '<section class="agent-single-section">' +
      '<a class="detail-back reveal" href="/agents/">Back to agents</a>' +
      '<div class="agent-single-header reveal">' +
        '<p class="section-label">Listings</p>' +
        '<h1 class="agent-single-heading">Properties by <em>' + a.name + '</em></h1>' +
      '</div>' +
      '<div class="agent-single-photo-wrap reveal">' +
        '<img src="' + a.photo + '" alt="' + a.name + '" loading="eager">' +
      '</div>' +
      '<div class="agent-single-meta-row reveal">' +
        '<div class="agent-single-info-col">' +
          '<h2 class="agent-single-name">' + a.name + '</h2>' +
          '<p class="agent-single-role">' + a.role + ' &nbsp;&middot;&nbsp; ' + a.years + '</p>' +
        '</div>' +
        '<div class="agent-single-contact-col">' +
          '<ul class="agent-single-contact-list">' +
            '<li>' + icoLocation + '<span>' + a.location + '</span></li>' +
            '<li>' + icoEmail    + '<a href="mailto:' + a.email + '">' + a.email + '</a></li>' +
            '<li>' + icoPhone    + '<a href="tel:' + a.phone.replace(/\s/g, '') + '">' + a.phone + '</a></li>' +
          '</ul>' +
        '</div>' +
      '</div>' +
      '<hr class="agent-single-divider reveal">' +
      '<div class="agent-single-listings">' +
        (hasProps
          ? propertyFilterWidget("agent-filter") + '<div class="properties-grid" id="agent-grid">' + agentProps.map(propertyCard).join('') + '</div>'
          : '<div class="agent-single-empty reveal">' +
              '<p class="agent-empty-text">No properties listed yet</p>' +
              '<p class="agent-empty-sub">This agent currently has no active listings. Explore all residences or contact them directly.</p>' +
              '<div class="button-row" style="margin-top:24px">' +
                '<a class="button button-outline" href="/properties/">Explore all properties <span>↗</span></a>' +
                '<a class="button" href="/contact-us/">Contact ' + a.name.split(' ')[0] + '</a>' +
              '</div>' +
            '</div>'
        ) +
      '</div>' +
    '</section>' +
    footer() +
    '</main>'
  );
}

function about() {
  return '<main class="page-wrap">' +

    /* ── 1. Centered text intro (no hero banner) ── */
    '<section class="about-intro-center">' +
      '<div class="about-intro-inner reveal">' +
        '<p class="section-label">About us</p>' +
        '<h1 class="about-intro-heading">Discover the <em>story</em><br>behind Manora</h1>' +
        '<p class="about-intro-sub">We are a dedicated team of real estate experts<br>committed to helping you find home, effortlessly.</p>' +
        '<div class="button-row about-intro-btns">' +
          '<a class="button" href="/contact-us/">Contact us</a>' +
          '<a class="button button-light" href="/#Services">What we do</a>' +
        '</div>' +
      '</div>' +
    '</section>' +

    /* ── 2. Full-bleed hero image ── */
    '<div class="about-hero-image-wrap">' +
      '<img src="/assets/' + AS.statsHome + '.avif" alt="Luxury beachfront property" loading="lazy">' +
    '</div>' +

    /* ── 3. Who we are + Mission / Vision ── */
    '<section class="section about-wwa-section">' +
      '<div class="intro-header reveal">' +
        '<p class="section-label">Who we are</p>' +
        '<h2 class="section-title intro-title">We\'re a passionate <em>collective</em> of<br>real estate professionals genuinely<br>dedicated to guiding <em>every</em> client<br>toward their perfect dream home</h2>' +
      '</div>' +
      '<div class="about-mv-grid reveal">' +
        '<div class="about-mv-card">' +
          img("amber", "Our Mission") +
          '<div class="about-mv-overlay"></div>' +
          '<div class="about-mv-content">' +
            '<h3>Our Mission</h3>' +
            '<p>Our mission is to simplify real estate by connecting people with homes that truly reflect their lifestyle, values, and future.</p>' +
          '</div>' +
        '</div>' +
        '<div class="about-mv-card">' +
          img("sapphire", "Our Vision") +
          '<div class="about-mv-overlay"></div>' +
          '<div class="about-mv-content">' +
            '<h3>Our Vision</h3>' +
            '<p>Our vision is to become the most trusted name in real estate, known for integrity, innovation, and lasting client relationships.</p>' +
          '</div>' +
        '</div>' +
      '</div>' +

      /* ── 4. Image-background stat cards ── */
      '<div class="about-stats-grid reveal">' +
        '<div class="about-stat-card">' +
          img("statsHome", "Properties sold") +
          '<div class="about-stat-overlay"></div>' +
          '<div class="about-stat-content">' +
            '<div class="about-stat-num stat-number" data-count-target="988" data-count-suffix="+">0+</div>' +
            '<div class="about-stat-caption">Properties sold</div>' +
          '</div>' +
        '</div>' +
        '<div class="about-stat-card">' +
          img("statsPeople", "Satisfaction rate") +
          '<div class="about-stat-overlay"></div>' +
          '<div class="about-stat-content">' +
            '<div class="about-stat-num stat-number" data-count-target="98" data-count-suffix="%">0%</div>' +
            '<div class="about-stat-caption">Satisfaction rate</div>' +
          '</div>' +
        '</div>' +
        '<div class="about-stat-card">' +
          img("statsAgent", "Expert agents") +
          '<div class="about-stat-overlay"></div>' +
          '<div class="about-stat-content">' +
            '<div class="about-stat-num stat-number" data-count-target="135" data-count-suffix="+">0+</div>' +
            '<div class="about-stat-caption">Expert agents</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +

    ctaSection() + footer() +
    '</main>';
}

function agentsListing() {
  return '<main class="page-wrap">' +
    '<section class="section agents-intro-section" id="Agents">' +
      '<div class="agents-intro-header reveal">' +
        '<p class="section-label">Agents</p>' +
        '<h1 class="agents-intro-title">Meet our <em>dedicated</em><br>expert agents</h1>' +
        '<p class="agents-intro-sub">Experienced people, thoughtful advice, and a steady hand at every step.</p>' +
      '</div>' +
      '<div class="agents-grid">' + agents.map(agentCard).join("") + '</div>' +
    '</section>' +
    ctaSection() + footer() +
    '</main>';
}
function listing() {
  return '<main class="page-wrap">' +
    '<section class="section listing-intro-section">' +
      '<div class="listing-intro-header reveal">' +
        '<p class="section-label">Properties</p>' +
        '<h1 class="listing-intro-title">Find spaces <em>built</em><br>for modern living</h1>' +
        '<p class="listing-intro-sub">Explore our full collection of handpicked properties<br>offering exceptional design, prime location, and value.</p>' +
      '</div>' +
      propertyFilterWidget("listing-filter") +
      '<div class="properties-grid" id="listing-grid">' + properties.map(propertyCard).join("") + '</div>' +
    '</section>' +
    ctaSection() + footer() + '</main>';
}
function propertyDetail(item) {
  const extra1 = item.title + " offers a thoughtfully designed home in " + item.location + ", combining carefully selected finishes with generous everyday comfort. The interiors make excellent use of natural light and create a calm, welcoming atmosphere from the moment you arrive.";
  const extra2 = "The living spaces have been planned for an easy flow between relaxing, entertaining, and daily routines. Quality materials, considered storage, and practical modern touches bring lasting comfort to every room.";
  return '<main class="page-wrap"><section class="detail-hero"><a class="detail-back reveal" href="/properties/">Back to properties</a><div class="detail-top reveal"><div><p class="eyebrow">Featured residence · ' + item.state + '</p><h1>' + item.title + '</h1><p class="detail-summary">' + item.description + '</p></div><a class="button" href="/contact-us/">Contact us <span>↗</span></a></div><div class="detail-gallery reveal">' + img(item.photo, item.title, "reveal") + img("amber", "Property interior", "reveal") + img("sapphire", "Exterior detail", "reveal") + '</div><div class="property-facts reveal">' + [["Bedroom",item.beds],["Price",item.price],["Bathroom",item.baths],["Size",item.size + " sq.ft"],["Parking Lots","2"],["Built year",item.year],["Floors","3"],["Location",item.location]].map((x) => '<div class="fact reveal"><span>' + x[0] + '</span><strong>' + x[1] + '</strong></div>').join("") + '</div></section><section class="detail-body reveal"><div class="eyebrow">About this property</div><p>' + extra1 + '</p><h2>Clean design, everyday ease</h2><p>' + extra2 + '</p><h2>Building perks worth noting</h2><p>Enjoy secure parking, welcoming shared spaces, and the convenience of attentive service. Thoughtful amenities add real everyday value while allowing your private home to remain calm and comfortable.</p><h2>' + item.location + ' location</h2><p>Close to shopping, dining, green spaces, and convenient connections across the city. This is a well-positioned home for people who want a little more ease in their daily routine.</p><p><strong>Speak with ' + item.agent + ', ' + item.role + '</strong> to arrange a private viewing.</p><a class="button" href="/contact-us/">Schedule a viewing</a></section><section class="section tight">' + sectionHeading("More properties", 'Explore similar <em>homes</em>', "") + '<div class="properties-grid">' + properties.filter((p) => p.slug !== item.slug).slice(0,3).map(propertyCard).join("") + '</div></section>' + footer() + '</main>';
}
function blogListing() {
  return hero('Explore articles for<br>smarter <em>buying</em>', 'Practical guidance and expert perspectives to help you confidently navigate every stage of buying.', 'Blogs', "amber") +
    '<main class="page-wrap"><section class="section tight"><div class="section-heading reveal"><div><p class="section-label">Ideas and advice</p><h2 class="section-title">Property knowledge for <em>what’s next</em></h2></div><a class="button button-outline" href="/agents/">Meet agents <span>↗</span></a></div><div class="blogs-grid">' + blogs.map(blogCard).join("") + '</div><div class="newsletter reveal"><div><h3>Subscribe for updates</h3><p>Receive the latest real estate news directly.</p></div><form data-newsletter><input type="email" placeholder="Email address" required><button class="button" type="submit">Subscribe</button></form></div></section>' + ctaSection() + footer() + '</main>';
}
const articleCopy = [
  ["Declutter before anything else","The single most effective staging step is also the simplest: remove excess furniture, personal items, and clutter from every room. Buyers need to imagine their own belongings in the space, which becomes difficult when a home feels crowded or overly personalized. Clearing countertops, closets, and shelves creates an immediate sense of space and calm."],
  ["Let natural light shine","Bright, naturally lit rooms consistently photograph and show better than dim, heavily curtained spaces. Open curtains and blinds before every viewing, and clean windows thoroughly to make the most of incoming light. Where natural light is more limited, well-placed lamps lift darker corners without feeling artificial."],
  ["Neutral tones appeal broadly","Bold paint colors and highly personalized decor can make it harder for buyers to picture the home as their own. Soft, neutral tones create a blank canvas that appeals to a wider range of tastes and lifestyles. Small styling touches, like fresh linens or simple greenery, still add warmth."]
];
function articleDetail(item) {
  return '<main class="page-wrap"><article class="article"><a class="detail-back reveal" href="/blogs/">Back to blogs</a><header class="article-header reveal"><p class="eyebrow">Property insights</p><h1>' + item.title + '</h1><p>' + item.summary + '</p><div class="article-meta">' + item.date + ' &nbsp;&middot;&nbsp; ' + item.read + '</div></header>' + img(item.image, item.title, "article-cover reveal") + '<div class="article-copy reveal"><p>' + (item.slug === "simple-home-staging-tips-that-sell" ? "Staging a home well can make the difference between a quick sale and a listing that lingers on the market for months. It is not about spending a small fortune on new furniture, but about presenting each room in its best, most functional light. Small, deliberate changes often have the biggest impact on how buyers respond to a space during a short viewing." : item.summary + " Making an informed decision starts with understanding what matters most to you, asking the right questions, and seeing how a place fits into your everyday life.") + '</p>' + articleCopy.map((x) => '<h2>' + x[0] + '</h2><p>' + x[1] + '</p>').join("") + '</div><div class="newsletter reveal"><div><h3>Subscribe for updates</h3><p>Get the latest real estate advice in your inbox.</p></div><form data-newsletter><input type="email" placeholder="Email address" required><button class="button" type="submit">Subscribe</button></form></div></article>' + blogSection(blogs.filter((b) => b.slug !== item.slug).slice(0,3), 'More property <em>insights</em>') + footer() + '</main>';
}
function contact() {
  return hero('Speak with our<br>friendly <em>team</em>', 'Our agents are ready to answer questions, offer advice, and help you get started right away.', 'Contact us', "step") +
    '<main class="page-wrap"><section class="contact-section"><div class="contact-intro reveal"><p class="section-label" style="text-align:left">Let\'s talk</p><h2>We\'re here to help you find your place.</h2><p>Share a few details and one of our friendly property experts will be in touch shortly.</p><div class="contact-info"><div><span>Email</span><a href="mailto:hellomanora@gmail.com">hellomanora@gmail.com</a></div><div><span>Phone</span><a href="tel:+001234567890">+001 234 567 890</a></div><div><span>Location</span>Berlin, Germany</div></div></div><form class="contact-form reveal" data-contact><label>Full Name<input name="name" placeholder="Your name" required></label><label>Email Address<input name="email" type="email" placeholder="you@example.com" required></label><label>Subject<input name="subject" placeholder="How can we help?"></label><label>Phone Number<input name="phone" type="tel" placeholder="+1 234 567 890"></label><label class="wide">Message<textarea name="message" placeholder="Tell us a little about what you\'re looking for..." required></textarea></label><button class="button wide" type="submit">Submit enquiry <span>↗</span></button><p class="form-status" aria-live="polite"></p></form></section>' + faqSection() + footer() + '</main>';
}
function notFound() {
  return hero('A better place<br>is still <em>out there</em>', 'We can\u2019t find this page, but we can help you find your next home.', 'Page not found', "hero") + '<main class="page-wrap">' + ctaSection() + footer() + '</main>';
}
function render() {
  path = getPath();
  const propMatch  = path.match(/^\/properties\/([^/]+)$/);
  const blogMatch  = path.match(/^\/blogs\/([^/]+)$/);
  const agentMatch = path.match(/^\/agents\/([^/]+)$/);
  let content;
  if (path === "/" || path === "/index.html") content = home();
  else if (path === "/about-us") content = about();
  else if (path === "/properties") content = listing();
  else if (path === "/agents") content = agentsListing();
  else if (path === "/contact-us") content = contact();
  else if (path === "/blogs") content = blogListing();
  else if (propMatch)  content = propertyDetail(properties.find((p) => p.slug === propMatch[1]) || properties[0]);
  else if (blogMatch)  content = articleDetail(blogs.find((b) => b.slug === blogMatch[1]) || blogs[0]);
  else if (agentMatch) { const a = agents.find((x) => x.slug === agentMatch[1]) || agents[0]; content = agentListings(a); }
  else content = notFound();
  app.innerHTML = header() + content + '<div class="search-overlay" data-search-overlay><div class="search-panel"><div class="search-panel-top"><h3>Find your next home</h3><button class="icon-button" aria-label="Close search" data-close-search>\xd7</button></div><form class="search-field" data-search-form><input name="q" placeholder="Search properties or locations" autocomplete="off"><button class="button" type="submit">Search</button></form><p class="search-hint">Try a location, property name, or \u201cFor Sale\u201d.</p><div class="search-results"></div></div></div>';
  if (path === "/properties") {
    document.title = "Properties \u2014 Manora";
  } else if (path === "/agents") {
    document.title = "Agents \u2014 Manora";
  } else if (path === "/about-us") {
    document.title = "About Us \u2014 Manora";
  } else if (path === "/contact-us") {
    document.title = "Contact Us \u2014 Manora";
  } else if (path === "/blogs") {
    document.title = "Blogs \u2014 Manora";
  } else if (propMatch) {
    const p = properties.find((x) => x.slug === propMatch[1]) || properties[0];
    document.title = p.title + " \u2014 Manora";
  } else if (blogMatch) {
    const b = blogs.find((x) => x.slug === blogMatch[1]) || blogs[0];
    document.title = b.title + " \u2014 Manora";
  } else if (agentMatch) {
    const a = agents.find((x) => x.slug === agentMatch[1]) || agents[0];
    document.title = "Properties by " + a.name + " \u2014 Manora";
  } else if (path === "/" || path === "/index.html") {
    document.title = "Manora \u2014 Find a place to call home";
  } else {
    document.title = "Page Not Found \u2014 Manora";
  }
  wire();
  handleHashScroll();
}


function handleHashScroll() {
  if (location.hash) {
    const id = location.hash.replace("#", "");
    const target = document.getElementById(id);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth" });
      }, 50);
      return;
    }
  }
  window.scrollTo(0, 0);
}

function navigate(url) {
  if (url === location.pathname + location.search + location.hash) return;
  history.pushState(null, "", url);
  render();
}

document.addEventListener("click", (event) => {
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest("a");
  if (!link) return;
  const href = link.getAttribute("href");
  if (!href) return;
  if (href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:") || href.startsWith("tel:") || link.target === "_blank") {
    return;
  }
  if (href.startsWith("#")) {
    event.preventDefault();
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      history.pushState(null, "", href);
    }
    return;
  }
  if (href.startsWith("/")) {
    event.preventDefault();
    navigate(href);
  }
});

window.addEventListener("popstate", () => {
  render();
});
function initPropertyFilters() {
  document.querySelectorAll("[data-filter-card]").forEach((card) => {
    const parent = card.closest("section") || card.parentElement;
    const grid = parent ? parent.querySelector(".properties-grid") : null;
    if (!grid) return;

    let baseList = properties;
    const agentMatch = path.match(/^\/agents\/([^/]+)$/);
    if (agentMatch) {
      const a = agents.find((x) => x.slug === agentMatch[1]) || agents[0];
      baseList = properties.filter((p) => p.agent === a.name);
    } else if (grid.id === "home-grid") {
      baseList = properties.slice(0, 6);
    }

    const typeInput = card.querySelector("[data-filter-type]");
    const priceSelect = card.querySelector("[data-filter-price]");
    const locSelect = card.querySelector("[data-filter-location]");
    const roomsSelect = card.querySelector("[data-filter-rooms]");
    const resetBtn = card.querySelector("[data-reset-btn]");
    const chipsContainer = card.querySelector("[data-active-chips]");

    function updateActiveChips() {
      if (!chipsContainer) return;
      const chips = [];
      const queryType = typeInput ? typeInput.value.trim() : "";
      const priceVal = priceSelect ? priceSelect.value : "all";
      const locVal = locSelect ? locSelect.value : "all";
      const roomsVal = roomsSelect ? roomsSelect.value : "all";

      if (queryType) {
        chips.push({ key: "type", label: '"' + queryType + '"' });
      }
      if (priceVal !== "all" && priceSelect) {
        const text = priceSelect.options[priceSelect.selectedIndex].text;
        chips.push({ key: "price", label: text });
      }
      if (locVal !== "all") {
        chips.push({ key: "location", label: locVal });
      }
      if (roomsVal !== "all") {
        chips.push({ key: "rooms", label: roomsVal + "+ Beds" });
      }

      chipsContainer.innerHTML = chips
        .map(
          (c) =>
            '<span class="prop-filter-chip">' +
            c.label +
            '<button type="button" data-clear-chip="' +
            c.key +
            '" aria-label="Remove filter">×</button></span>'
        )
        .join("");

      chipsContainer.querySelectorAll("[data-clear-chip]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.clearChip;
          if (key === "type" && typeInput) typeInput.value = "";
          if (key === "price" && priceSelect) priceSelect.value = "all";
          if (key === "location" && locSelect) locSelect.value = "all";
          if (key === "rooms" && roomsSelect) roomsSelect.value = "all";
          doFilter(false);
        });
      });
    }

    function doReset() {
      if (typeInput) typeInput.value = "";
      if (priceSelect) priceSelect.value = "all";
      if (locSelect) locSelect.value = "all";
      if (roomsSelect) roomsSelect.value = "all";
      doFilter(false);
    }

    function matchPrice(num, range) {
      switch (range) {
        case "1m-10m":    return num >= 1000000 && num <= 10000000;
        case "10m-30m":   return num > 10000000 && num <= 30000000;
        case "30m-60m":   return num > 30000000 && num <= 60000000;
        case "60m-100m":  return num > 60000000 && num <= 100000000;
        case "100m-250m": return num > 100000000 && num <= 250000000;
        case "250m-500m": return num > 250000000 && num <= 500000000;
        case "500m-750m": return num > 500000000 && num <= 750000000;
        case "750m-1b":   return num > 750000000 && num <= 1000000000;
        case "1b-2b":     return num > 1000000000 && num <= 2000000000;
        case "2b-3.5b":   return num > 2000000000 && num <= 3500000000;
        case "3.5b-5b":   return num > 3500000000 && num <= 5000000000;
        case "5b-7b":     return num > 5000000000 && num <= 7000000000;
        case "7b-10b":    return num > 7000000000 && num <= 10000000000;
        case "over-10b":  return num > 10000000000;
        default:          return true;
      }
    }

    function doFilter(scrollOnSearch) {
      updateActiveChips();
      const queryType = typeInput ? typeInput.value.trim().toLowerCase() : "";
      const priceVal = priceSelect ? priceSelect.value : "all";
      const locVal = locSelect ? locSelect.value : "all";
      const roomsVal = roomsSelect ? roomsSelect.value : "all";

      const filtered = baseList.filter((p) => {
        if (queryType) {
          const str = (p.title + " " + p.description + " " + p.state + " " + p.location).toLowerCase();
          if (!str.includes(queryType)) return false;
        }

        if (priceVal !== "all") {
          const num = p.priceNum || parseFloat(String(p.price).replace(/[^0-9.]/g, "")) || 0;
          if (!matchPrice(num, priceVal)) return false;
        }

        if (locVal !== "all") {
          if (p.location.toLowerCase() !== locVal.toLowerCase()) return false;
        }

        if (roomsVal !== "all") {
          const minRooms = parseInt(roomsVal, 10);
          if (p.beds < minRooms) return false;
        }

        return true;
      });

      if (filtered.length > 0) {
        grid.innerHTML = filtered.map(propertyCard).join("");
        grid.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-revealed"));
      } else {
        grid.innerHTML =
          '<div class="prop-filter-empty reveal is-revealed">' +
            '<p class="prop-empty-title">No properties match your criteria</p>' +
            '<p class="prop-empty-sub">Try adjusting your filters, location, or price range to discover available residences.</p>' +
            '<button type="button" class="button button-outline prop-filter-reset">Reset filters <span>↗</span></button>' +
          '</div>';
        const emptyResetBtn = grid.querySelector(".prop-filter-reset");
        if (emptyResetBtn) {
          emptyResetBtn.addEventListener("click", doReset);
        }
      }

      if (scrollOnSearch) {
        grid.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }

    if (typeInput) typeInput.addEventListener("input", () => doFilter(false));
    if (priceSelect) priceSelect.addEventListener("change", () => doFilter(false));
    if (locSelect) locSelect.addEventListener("change", () => doFilter(false));
    if (roomsSelect) roomsSelect.addEventListener("change", () => doFilter(false));
    if (resetBtn) resetBtn.addEventListener("click", doReset);
  });
}
function wire() {
  document.querySelectorAll(".hero-video").forEach((video) => {
    video.addEventListener("loadeddata", () => video.classList.add("loaded"));
    video.addEventListener("error", () => video.remove());
    if (video.readyState > 2) video.classList.add("loaded");
  });
  const menu = document.querySelector("[data-menu]");
  if (menu) menu.addEventListener("click", () => document.querySelector(".nav-links").classList.toggle("open"));
  const search = document.querySelector("[data-search]");
  const overlay = document.querySelector("[data-search-overlay]");
  if (search && overlay) {
    search.addEventListener("click", () => { overlay.classList.add("open"); const input = overlay.querySelector("input"); if (input) input.focus(); });
    overlay.querySelector("[data-close-search]").addEventListener("click", () => overlay.classList.remove("open"));
    overlay.addEventListener("click", (event) => { if (event.target === overlay) overlay.classList.remove("open"); });
    overlay.querySelector("[data-search-form]").addEventListener("submit", (event) => {
      event.preventDefault();
      const query = new FormData(event.currentTarget).get("q").toString().trim().toLowerCase();
      const matches = properties.filter((p) => (p.title + " " + p.location + " " + p.state).toLowerCase().includes(query));
      const results = overlay.querySelector(".search-results");
      results.innerHTML = matches.length ? '<div class="properties-grid" style="grid-template-columns:1fr">' + matches.slice(0,4).map(propertyCard).join("") + '</div>' : '<p class="empty-state">No matches yet. Try another name or location.</p>';
    });
  }
  document.querySelectorAll(".faq-question").forEach((button) => button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const container = item.closest(".faq-list") || document;
    const wasOpen = item.classList.contains("open");
    container.querySelectorAll(".faq-item.open").forEach((openItem) => {
      openItem.classList.remove("open");
      const btn = openItem.querySelector(".faq-question");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
    if (!wasOpen) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  }));
  initPropertyFilters();
  document.querySelectorAll("[data-step]").forEach((button) => button.addEventListener("click", () => {
    const data = [
      { title: "Search", emphasis: "properties", body: "Browse our carefully curated collection of fully verified listings, filter easily by location, price range, and size, and shortlist homes matching your exact needs.", features: ["Smart Filters", "Verified Listings", "Instant Results"], image: "step", alt: "A welcoming neighborhood of homes" },
      { title: "Schedule", emphasis: "viewing", body: "Connect directly with a dedicated agent, book a convenient time, and let our experts prepare your shortlisted properties in person or virtually.", features: ["Flexible Timing", "Expert Agents", "Virtual Tours"], image: "step2", alt: "Homeowners holding keys outside their new home" },
      { title: "Close", emphasis: "deal", body: "Receive expert guidance through careful negotiation, paperwork, and financing, then confidently finalize your new home with complete support right through to the very last step.", features: ["Legal Support", "Fast Closing", "Secure Payment"], image: "step3", alt: "A couple celebrating their new home" }
    ][Number(button.dataset.step)];
    document.querySelectorAll("[data-step]").forEach((b) => b.classList.remove("active")); button.classList.add("active");
    document.querySelector(".steps-panel .eyebrow").textContent = "Step 0" + (Number(button.dataset.step) + 1);
    document.querySelector(".steps-panel h3").innerHTML = data.title + " <em>" + data.emphasis + "</em>";
    document.querySelector(".steps-panel p").textContent = data.body;
    const stepImage = document.querySelector(".steps-photo img");
    stepImage.src = "/assets/" + AS[data.image] + ".avif";
    stepImage.alt = data.alt;
    document.querySelector(".included").innerHTML = data.features.map((x) => "<span>" + x + "</span>").join("");
  }));
  const stage = document.querySelector("[data-services-stage]");
  if (stage) {
    let activeIdx = 1;
    const items = stage.querySelectorAll(".service-item");
    const total = items.length;

    function updateCarousel(newIdx) {
      activeIdx = (newIdx + total) % total;
      items.forEach((item, i) => {
        const offset = ((i - activeIdx + 7) % total) - 2;
        item.dataset.offset = String(offset);
      });
    }

    const prevBtn = stage.querySelector('[data-service-arrow="prev"]');
    const nextBtn = stage.querySelector('[data-service-arrow="next"]');
    if (prevBtn) prevBtn.addEventListener("click", () => updateCarousel(activeIdx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => updateCarousel(activeIdx + 1));

    items.forEach((item, i) => {
      item.addEventListener("click", () => {
        if (i !== activeIdx) updateCarousel(i);
      });
    });

    let isWheelThrottled = false;
    stage.addEventListener("wheel", (e) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 20) return;
      if (isWheelThrottled) return;
      isWheelThrottled = true;
      if (delta > 0) {
        updateCarousel(activeIdx + 1);
      } else {
        updateCarousel(activeIdx - 1);
      }
      setTimeout(() => { isWheelThrottled = false; }, 380);
    }, { passive: true });

    let startX = null;
    stage.addEventListener("pointerdown", (e) => {
      startX = e.clientX;
    });
    stage.addEventListener("pointerup", (e) => {
      if (startX === null) return;
      const diff = e.clientX - startX;
      startX = null;
      if (Math.abs(diff) > 40) {
        if (diff < 0) updateCarousel(activeIdx + 1);
        else updateCarousel(activeIdx - 1);
      }
    });
  }
  initReviewsSlider();
  document.querySelectorAll("[data-contact]").forEach((form) => form.addEventListener("submit", (event) => { event.preventDefault(); form.querySelector(".form-status").textContent = "Thank you — your enquiry is ready for our team."; form.reset(); }));
  document.querySelectorAll("[data-newsletter]").forEach((form) => form.addEventListener("submit", (event) => { event.preventDefault(); const button = form.querySelector("button"); button.textContent = "Subscribed"; button.disabled = true; }));
  initScrollReveals();
  initCounters();
}

function initReviewsSlider() {
  const container = document.querySelector("[data-reviews-section]");
  if (!container) return;

  const reviews = [
    {
      name: "Marcus & Elena Vance",
      role: "Penthouse Owners, Berlin",
      avatar: "/assets/review-avatar-1.jpg",
      quote: "“Working with Manora was an effortless experience from our very first consultation. Their advisors found us a rare off-market penthouse overlooking the Tiergarten, negotiating every detail with exceptional poise, transparency, and discretion.”"
    },
    {
      name: "Sarah Mitchell",
      role: "Private Villa Owner, Zurich",
      avatar: "/assets/review-avatar-2.jpg",
      quote: "“The team’s architectural knowledge and curated portfolio are second to none. They took the time to understand exactly how our family lives, guiding us toward a hillside sanctuary that exceeded every expectation.”"
    },
    {
      name: "David Sterling",
      role: "Private Investor, London & Dubai",
      avatar: "/assets/review-avatar-3.jpg",
      quote: "“Manora operates with the precision of a family office and the refined taste of an elite design studio. Their valuation insights and prime location access made acquiring our Mediterranean estates remarkably seamless.”"
    },
    {
      name: "Amara & Julian Croft",
      role: "Coastal Estate Owners, Cascais",
      avatar: "/assets/review-avatar-4.jpg",
      quote: "“From private architectural walkthroughs to final handover, Manora’s attention to detail and personal dedication were extraordinary. They have set a completely new standard for luxury real estate.”"
    }
  ];

  let current = 0;
  const total = reviews.length;

  const prevAvatarBtn = container.querySelector('[data-review-nav="prev"]');
  const activeAvatarImg = container.querySelector('[data-review-avatar="active"]');
  const nextAvatarBtn = container.querySelector('[data-review-nav="next"]');
  const quoteEl = container.querySelector("[data-review-quote]");
  const nameEl = container.querySelector("[data-review-name]");
  const roleEl = container.querySelector("[data-review-role]");
  const prevArrow = container.querySelector('[data-review-arrow="prev"]');
  const nextArrow = container.querySelector('[data-review-arrow="next"]');
  const cardBody = container.querySelector("[data-review-body]");

  let isAnimating = false;

  function renderReview(idx) {
    if (isAnimating) return;
    isAnimating = true;
    current = (idx + total) % total;
    const prevIdx = (current - 1 + total) % total;
    const nextIdx = (current + 1) % total;

    if (cardBody) {
      cardBody.style.opacity = "0";
      cardBody.style.transform = "translateY(8px)";
    }

    setTimeout(() => {
      if (prevAvatarBtn) {
        const prevImg = prevAvatarBtn.querySelector("img");
        if (prevImg) {
          prevImg.src = reviews[prevIdx].avatar;
          prevImg.alt = reviews[prevIdx].name;
        }
        prevAvatarBtn.setAttribute("aria-label", "Previous: " + reviews[prevIdx].name);
      }
      if (activeAvatarImg) {
        activeAvatarImg.src = reviews[current].avatar;
        activeAvatarImg.alt = reviews[current].name;
      }
      if (nextAvatarBtn) {
        const nextImg = nextAvatarBtn.querySelector("img");
        if (nextImg) {
          nextImg.src = reviews[nextIdx].avatar;
          nextImg.alt = reviews[nextIdx].name;
        }
        nextAvatarBtn.setAttribute("aria-label", "Next: " + reviews[nextIdx].name);
      }
      if (quoteEl) quoteEl.textContent = reviews[current].quote;
      if (nameEl) nameEl.textContent = reviews[current].name;
      if (roleEl) roleEl.textContent = reviews[current].role;

      if (cardBody) {
        cardBody.style.opacity = "1";
        cardBody.style.transform = "translateY(0)";
      }
      setTimeout(() => {
        isAnimating = false;
      }, 200);
    }, 180);
  }

  if (prevArrow) prevArrow.addEventListener("click", () => renderReview(current - 1));
  if (nextArrow) nextArrow.addEventListener("click", () => renderReview(current + 1));
  if (prevAvatarBtn) prevAvatarBtn.addEventListener("click", () => renderReview(current - 1));
  if (nextAvatarBtn) nextAvatarBtn.addEventListener("click", () => renderReview(current + 1));
}

function initScrollReveals() {
  const reveals = document.querySelectorAll(".reveal:not(.is-revealed)");
  if (!reveals.length) return;

  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    reveals.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: "0px 0px -30px 0px"
  });

  reveals.forEach((el) => observer.observe(el));
}

function initCounters() {
  const elements = document.querySelectorAll("[data-count-target]");
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        obs.unobserve(entry.target);
        animateCounter(entry.target);
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: "0px 0px -20px 0px"
  });

  elements.forEach((el) => observer.observe(el));
}

function animateCounter(el) {
  const target = parseFloat(el.getAttribute("data-count-target")) || 0;
  const suffix = el.getAttribute("data-count-suffix") || "";
  const prefix = el.getAttribute("data-count-prefix") || "";

  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = prefix + target.toLocaleString() + suffix;
    return;
  }

  const duration = 1600;
  const startTime = performance.now();

  function tick(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Quintic ease out (1 - (1 - progress)^4): rapid start, ultra smooth landing
    const ease = 1 - Math.pow(1 - progress, 4);
    const current = Math.floor(ease * target);
    el.textContent = prefix + current.toLocaleString() + suffix;

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = prefix + target.toLocaleString() + suffix;
    }
  }

  requestAnimationFrame(tick);
}

render();

