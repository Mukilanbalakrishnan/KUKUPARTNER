import type {
  CSRProject,
  Experience,
  Farm,
  FarmStay,
  Workshop,
} from '../types';

export const IMAGES = {
  heroLandscape: '/images/hero-sunrise-forest.webp',
  farmOrchard: '/images/farm-dairy-orchard.webp',
  partnerFarmer: '/images/partner-farmer.webp',
  // Curated nature & agricultural photography (replaceable sample assets)
  forestMist:
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80',
  teaTerraces:
    'https://images.unsplash.com/photo-1582281298055-e25b84a30b0b?auto=format&fit=crop&w=1400&q=80',
  farmStayCottage: '/images/tamil-nadu-farm-stay.webp',
  woodenVeranda: '/images/farm-dairy-orchard.webp',
  soilHands:
    'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1400&q=80',
  botanicalGarden:
    'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1400&q=80',
  harvestBasket:
    'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=1200&q=85',
  dairyPasture:
    'https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1400&q=80',
  schoolGarden:
    'https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&w=1400&q=80',
  corporateTable:
    'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1400&q=80',
  watershedHills:
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1400&q=80',
  ricePaddies:
    'https://images.unsplash.com/photo-1536657464919-892534f60d6e?auto=format&fit=crop&w=1400&q=80',
};

export const FARMS: Farm[] = [
  {
    slug: 'kaveri-shade-coffee-estate',
    name: 'Kaveri Shade Coffee & Spice Estate',
    district: 'Kodagu (Coorg)',
    region: 'Western Ghats, Karnataka',
    farmType: 'Agroforestry & Spice Estate',
    verificationLevel: 'Field-Verified Partner',
    summary:
      'A 42-acre shade-grown Arabica, black pepper, and cardamom estate bordered by native shola forest.',
    introduction:
      'Stewarded by three generations of the Bopanna family, Kaveri Shade operates without synthetic inputs, relying on multi-tier canopy cover, rainwater percolation trenches, and native bee pollination. Visitors walk shaded estate trails, observe seasonal coffee processing, and share traditional Kodava lunches cooked over wood-fired hearths.',
    coverImage: IMAGES.partnerFarmer,
    gallery: [IMAGES.partnerFarmer, IMAGES.teaTerraces, IMAGES.forestMist],
    activities: [
      'Guided Shade-Coffee & Spice Walk',
      'Native Stingless Bee Apiary Observation',
      'Seasonal Pulping & Sun-Drying Tour',
      'Wood-Fired Farm-to-Table Lunch',
    ],
    facilities: [
      'Shaded dining pavilion',
      'Clean spring-water restrooms',
      'Wheelchair-accessible main courtyard',
      'On-site first-aid kit',
    ],
    suitability: ['Families', 'Solo & Couples', 'Schools & Colleges', 'Corporate Groups'],
    policies: [
      'Enquiry-led visits only; exact estate gate directions shared after confirmation.',
      'No single-use plastics or loud portable speakers on estate trails.',
      'Closed-toe walking shoes recommended during monsoon months.',
    ],
    seasonality: 'October to May (Harvest season: December to February)',
    indicativeRange: '₹1,200 – ₹1,800 per visitor',
  },
  {
    slug: 'sahya-living-soil-farm',
    name: 'Sahya Living Soil & Dairy Homestead',
    district: 'Mulshi, Pune',
    region: 'Sahyadri Foothills, Maharashtra',
    farmType: 'Organic Dairy & Regenerative Farm',
    verificationLevel: 'Field-Verified Partner',
    summary:
      'Indigenous Gir cattle pasture, heirloom millet plots, and hands-on soil microbiology learning in the Sahyadri valley.',
    introduction:
      'Located in the Mulshi valley, Sahya Living Soil integrates rotational grazing with bio-enriched composting and seasonal vegetable beds. Families, school cohorts, and soil enthusiasts visit to experience ethical dairy stewardship, churn cultured bilona ghee, and learn how living topsoil retains monsoon rainfall.',
    coverImage: IMAGES.farmOrchard,
    gallery: [IMAGES.farmOrchard, IMAGES.dairyPasture, IMAGES.soilHands],
    activities: [
      'Morning Pasture & Indigenous Cattle Care',
      'Living Compost & Jeevamrut Preparation',
      'Heirloom Seed Bed Sowing',
      'Seasonal Millet & Buttermilk Tasting',
    ],
    facilities: [
      'Covered outdoor classroom',
      'Handwashing stations',
      'Two stone farm-stay cottages',
      'Dedicated bus parking bay',
    ],
    suitability: ['Families', 'Schools & Colleges', 'Corporate Groups'],
    policies: [
      'Children under 12 must be accompanied by a guardian near livestock enclosures.',
      'Visits scheduled in morning or late-afternoon slots to respect animal rest hours.',
    ],
    seasonality: 'Year-round (Peak greenery: July to January)',
    indicativeRange: '₹950 – ₹1,600 per visitor',
  },
  {
    slug: 'nilgiri-mist-orchard-sanctuary',
    name: 'Nilgiri Mist Orchard & Tea Sanctuary',
    district: 'Kotagiri, Nilgiris',
    region: 'Nilgiri Biosphere, Tamil Nadu',
    farmType: 'Highland Orchard & Tea Garden',
    verificationLevel: 'Reviewed Host Farm',
    summary:
      'High-altitude heirloom pears, avocados, and artisanal orthodox tea plots overlooking the Eastern Nilgiri slopes.',
    introduction:
      'Perched at 1,850 metres above sea level, Nilgiri Mist balances small-batch orthodox tea cultivation with stone-fruit orchards and native Toda grassland restoration. Guests stay in timber-and-stone cottages, join morning leaf plucking, and explore guided botanical trails.',
    coverImage: IMAGES.farmStayCottage,
    gallery: [IMAGES.farmStayCottage, IMAGES.teaTerraces, IMAGES.woodenVeranda],
    activities: [
      'Artisanal Orthodox Tea Plucking & Tasting',
      'Highland Orchard Walk',
      'Botanical Pressing & Herbal Infusion',
      'Dusk Birdwatching Along Valley Ridges',
    ],
    facilities: [
      'Three timber farm cottages',
      'Solar-heated water',
      'Library & tea-tasting veranda',
      'Zero-waste kitchen',
    ],
    suitability: ['Solo & Couples', 'Families', 'Corporate Groups'],
    policies: [
      'Quiet hours observed after 9:30 PM to preserve nocturnal wildlife habitat.',
      'Manual availability confirmation required for all cottage stays.',
    ],
    seasonality: 'September to June',
    indicativeRange: '₹4,500 – ₹6,800 per night (cottage)',
  },
  {
    slug: 'kaveri-delta-seed-commons',
    name: 'Cauvery Delta Seed & Wetland Commons',
    district: 'Thanjavur',
    region: 'Cauvery Delta, Tamil Nadu',
    farmType: 'Heritage Paddy & Wetland Farm',
    verificationLevel: 'Documented Impact Partner',
    summary:
      'Conserving over 140 traditional Tamil paddy varieties alongside duck-integrated wetland farming and community seed banks.',
    introduction:
      'Working closely with smallholder farmers across the Cauvery delta, this living seed commons demonstrates climate-resilient paddy cultivation, azolla bio-fertilizer ponds, and community grain storage. Ideal for agricultural colleges, CSR teams, and curious travellers.',
    coverImage: IMAGES.ricePaddies,
    gallery: [IMAGES.ricePaddies, IMAGES.schoolGarden, IMAGES.watershedHills],
    activities: [
      'Heritage Paddy Seed Bank Tour',
      'Wetland Ecology & Duck-Rice Integration Walk',
      'Traditional Grain Milling & Porridge Tasting',
    ],
    facilities: [
      'Community seed archive hall',
      'Shaded briefing courtyard',
      'Restrooms and drinking water refill station',
    ],
    suitability: ['Schools & Colleges', 'CSR Teams', 'Families'],
    policies: [
      'Institutional visits require at least 10 days prior coordination.',
      'Photography of community members requires on-site consent.',
    ],
    seasonality: 'August to March',
    indicativeRange: '₹800 – ₹1,400 per participant',
  },
];

export const EXPERIENCES: Experience[] = [
  {
    slug: 'morning-shade-coffee-spice-trail',
    title: 'Morning Shade-Coffee & Spice Trail',
    farmSlug: 'kaveri-shade-coffee-estate',
    farmName: 'Kaveri Shade Coffee & Spice Estate',
    district: 'Kodagu (Coorg)',
    region: 'Western Ghats, Karnataka',
    category: 'farm-visits',
    farmType: 'Agroforestry & Spice Estate',
    summary:
      'Walk beneath century-old rosewood and fig canopies to trace how shade-grown coffee, black pepper, and cardamom thrive together.',
    coverImage: IMAGES.partnerFarmer,
    gallery: [IMAGES.partnerFarmer, IMAGES.forestMist, IMAGES.harvestBasket],
    duration: '4 hours (8:30 AM – 12:30 PM)',
    pricingBasis: 'Per person (minimum 2 visitors)',
    indicativePrice: 1450,
    groupSize: '2 – 14 guests',
    capacity: '14 visitors per slot',
    seasonality: 'October – May',
    suitableAudience: ['Families', 'Solo & Couples'],
    foodAndFacilities: ['Traditional Kodava farm lunch', 'Herbal welcome drink', 'Restrooms'],
    inclusions: [
      'Guided 3-hour estate & native bee trail with host grower',
      'Seasonal coffee roasting & brewing demonstration',
      'Home-cooked farm lunch with estate-grown greens',
    ],
    exclusions: [
      'Intercity transport to Kodagu',
      'Packaged estate produce purchases',
    ],
    itinerary: [
      {
        time: '08:30 AM',
        activity: 'Arrival & Estate Welcome',
        detail: 'Meet your host family at the estate courtyard over warm cardamom-infused filter coffee.',
      },
      {
        time: '09:15 AM',
        activity: 'Canopy & Spice Walk',
        detail: 'Explore multi-tier agroforestry plots, pepper vines, and rainwater percolation trenches.',
      },
      {
        time: '11:00 AM',
        activity: 'Drying Yard & Roasting',
        detail: 'Hands-on look at cherry sorting, sun-drying beds, and small-batch cast-iron roasting.',
      },
      {
        time: '12:00 PM',
        activity: 'Farm-to-Table Lunch',
        detail: 'Shared seasonal meal featuring bamboo shoot curry, red rice, and estate fruits.',
      },
    ],
    policies: [
      'Enquiry-led scheduling; host confirms exact gate directions after coordination.',
      'Rescheduling permitted up to 48 hours before visit date.',
    ],
    enquiryStatus: 'Open for enquiries',
    verificationLevel: 'Field-Verified Partner',
    recentlyChecked: '2026-11-18',
  },
  {
    slug: 'living-soil-dairy-homestead-day',
    title: 'Living Soil, Gir Cattle & Millet Homestead Day',
    farmSlug: 'sahya-living-soil-farm',
    farmName: 'Sahya Living Soil & Dairy Homestead',
    district: 'Mulshi, Pune',
    region: 'Sahyadri Foothills, Maharashtra',
    category: 'farm-visits',
    farmType: 'Organic Dairy & Regenerative Farm',
    summary:
      'Spend an unhurried morning tending pastures, learning living compost craft, and tasting stone-ground millet flatbreads.',
    coverImage: IMAGES.farmOrchard,
    gallery: [IMAGES.farmOrchard, IMAGES.dairyPasture, IMAGES.harvestBasket],
    duration: '5 hours (7:30 AM – 12:30 PM)',
    pricingBasis: 'Per adult (concessional rate for children 5–12)',
    indicativePrice: 1200,
    groupSize: '2 – 20 guests',
    capacity: '20 visitors per day',
    seasonality: 'Year-round',
    suitableAudience: ['Families', 'Solo & Couples'],
    foodAndFacilities: ['Farm breakfast & lunch', 'Shaded pavilion', 'Accessible restrooms'],
    inclusions: [
      'Guided morning pasture walk and ethical dairy introduction',
      'Hands-on vegetable harvesting and compost bed session',
      'Wholesome farm breakfast and mid-day millet thali',
    ],
    exclusions: ['Personal travel to Mulshi valley'],
    itinerary: [
      {
        time: '07:30 AM',
        activity: 'Sunrise Pasture Greeting',
        detail: 'Arrive as morning mist lifts off the Sahyadris; meet the indigenous Gir herd.',
      },
      {
        time: '08:45 AM',
        activity: 'Homestead Breakfast',
        detail: 'Freshly steamed bhakri, cultured butter, and seasonal orchard fruit.',
      },
      {
        time: '10:00 AM',
        activity: 'Soil & Seed Bed Immersion',
        detail: 'Prepare microbial bio-inputs and harvest seasonal greens with farm stewards.',
      },
      {
        time: '12:00 PM',
        activity: 'Harvest Lunch & Departure',
        detail: 'Closing circle and shared farm lunch under the mango grove.',
      },
    ],
    policies: [
      'Exact farm coordinates shared upon enquiry confirmation.',
      'Footwear-friendly paths; monsoon rain gear advised July–September.',
    ],
    enquiryStatus: 'Open for enquiries',
    verificationLevel: 'Field-Verified Partner',
    recentlyChecked: '2026-11-24',
  },
  {
    slug: 'natural-composting-kitchen-garden-workshop',
    title: 'Regenerative Composting & Kitchen Garden Craft',
    farmSlug: 'sahya-living-soil-farm',
    farmName: 'Sahya Living Soil & Dairy Homestead',
    district: 'Mulshi, Pune',
    region: 'Sahyadri Foothills, Maharashtra',
    category: 'workshops',
    farmType: 'Organic Dairy & Regenerative Farm',
    summary:
      'A practical full-day workshop on aerobic compost piles, bio-enzymes, and building resilient home or community food beds.',
    coverImage: IMAGES.soilHands,
    gallery: [IMAGES.soilHands, IMAGES.botanicalGarden],
    duration: '6 hours (9:00 AM – 3:00 PM)',
    pricingBasis: 'Per participant (includes starter kit)',
    indicativePrice: 2400,
    groupSize: '8 – 16 participants',
    capacity: '16 seats per cohort',
    seasonality: 'Year-round (Monthly weekend cohorts)',
    suitableAudience: ['Solo & Couples', 'Families'],
    foodAndFacilities: ['Field lunch & herbal tea', 'Printed field manual', 'Covered worktable'],
    inclusions: [
      '6 hours of guided field instruction',
      'Heirloom seed starter pack & field notebook',
      'Organic lunch and afternoon herbal infusion',
    ],
    exclusions: ['Overnight accommodation (available separately on enquiry)'],
    itinerary: [
      {
        time: '09:00 AM',
        activity: 'Soil Observation Walk',
        detail: 'Compare forest floor humus with cultivated topsoil using simple field tests.',
      },
      {
        time: '10:30 AM',
        activity: 'Building a Thermal Compost Pile',
        detail: 'Layering carbon, nitrogen, and microbial inoculants for odour-free decomposition.',
      },
      {
        time: '01:00 PM',
        activity: 'Farm Lunch & Q&A',
        detail: 'Shared lunch followed by troubleshooting urban balcony and backyard beds.',
      },
    ],
    policies: [
      'Minimum cohort of 6 participants required for scheduled group dates.',
    ],
    enquiryStatus: 'Open for enquiries',
    verificationLevel: 'Field-Verified Partner',
    recentlyChecked: '2026-11-20',
  },
  {
    slug: 'school-wetland-seed-ecology-field-day',
    title: 'Seed Sovereignty & Wetland Ecology Field Day',
    farmSlug: 'kaveri-delta-seed-commons',
    farmName: 'Cauvery Delta Seed & Wetland Commons',
    district: 'Thanjavur',
    region: 'Cauvery Delta, Tamil Nadu',
    category: 'education',
    farmType: 'Heritage Paddy & Wetland Farm',
    summary:
      'Curriculum-aligned field immersion for high school and college students studying biodiversity, water cycles, and heritage grains.',
    coverImage: IMAGES.schoolGarden,
    gallery: [IMAGES.schoolGarden, IMAGES.ricePaddies],
    duration: '5 hours (8:30 AM – 1:30 PM)',
    pricingBasis: 'Per student (1 educator complimentary per 15 students)',
    indicativePrice: 850,
    groupSize: '20 – 45 students',
    capacity: '45 students per batch',
    seasonality: 'August – March',
    suitableAudience: ['Schools & Colleges'],
    foodAndFacilities: ['Mid-morning millet snack & lunch', 'First-aid station', 'Bus parking'],
    inclusions: [
      'Facilitated field modules by resident agronomists',
      'Student observation worksheet',
      'Wholesome traditional lunch and safe drinking water',
    ],
    exclusions: ['School bus transportation'],
    itinerary: [
      {
        time: '08:30 AM',
        activity: 'Orientation & Safety Briefing',
        detail: 'Welcome at the seed commons courtyard and division into small field groups.',
      },
      {
        time: '09:15 AM',
        activity: 'Heritage Seed Archive Lab',
        detail: 'Examine 140+ traditional paddy varieties and understand drought & flood resilience.',
      },
      {
        time: '11:00 AM',
        activity: 'Wetland Pond & Bund Transect',
        detail: 'Measure water clarity, observe beneficial insects, and study duck-rice symbiosis.',
      },
    ],
    policies: [
      'Requires institutional permission letter and student-teacher ratio of at least 15:1.',
    ],
    enquiryStatus: 'Open for enquiries',
    verificationLevel: 'Documented Impact Partner',
    recentlyChecked: '2026-11-15',
  },
  {
    slug: 'corporate-agroforestry-leadership-retreat',
    title: 'Unplugged Agroforestry & Team Stewardship Retreat',
    farmSlug: 'kaveri-shade-coffee-estate',
    farmName: 'Kaveri Shade Coffee & Spice Estate',
    district: 'Kodagu (Coorg)',
    region: 'Western Ghats, Karnataka',
    category: 'group-experiences',
    farmType: 'Agroforestry & Spice Estate',
    summary:
      'A full-day off-grid team retreat combining guided forest walks, collaborative farm stewardship, and long-table estate dining.',
    coverImage: IMAGES.corporateTable,
    gallery: [IMAGES.corporateTable, IMAGES.partnerFarmer, IMAGES.forestMist],
    duration: 'Full Day (9:00 AM – 5:00 PM)',
    pricingBasis: 'Custom quotation based on group size & itinerary',
    indicativePrice: null,
    groupSize: '12 – 35 participants',
    capacity: '35 participants',
    seasonality: 'October – May',
    suitableAudience: ['Corporate Groups'],
    foodAndFacilities: ['Shaded teakwood meeting pavilion', 'Three farm-fresh meals', 'Restrooms'],
    inclusions: [
      'Private use of bamboo & teakwood garden pavilion',
      'Facilitated morning nature walk & afternoon hands-on planting',
      'Morning coffee, long-table harvest lunch, and evening tea',
    ],
    exclusions: ['AV projector rentals (unplugged format encouraged)', 'Group transport'],
    itinerary: [
      {
        time: '09:00 AM',
        activity: 'Arrival & Grounding Walk',
        detail: 'Silent canopy walk and welcome coffee to transition away from screens.',
      },
      {
        time: '10:45 AM',
        activity: 'Pavilion Strategy Session',
        detail: 'Open-air team dialogue surrounded by birdcall and shade trees.',
      },
      {
        time: '02:30 PM',
        activity: 'Collaborative Nursery Stewardship',
        detail: 'Teams pot native shade saplings for the estate’s monsoon corridor.',
      },
    ],
    policies: [
      'Custom itinerary and quotation shared within 48 hours of enquiry.',
    ],
    enquiryStatus: 'Request Quote',
    verificationLevel: 'Field-Verified Partner',
    recentlyChecked: '2026-11-22',
  },
  {
    slug: 'nilgiri-orthodox-tea-orchard-immersion',
    title: 'Orthodox Tea & Highland Orchard Immersion',
    farmSlug: 'nilgiri-mist-orchard-sanctuary',
    farmName: 'Nilgiri Mist Orchard & Tea Sanctuary',
    district: 'Kotagiri, Nilgiris',
    region: 'Nilgiri Biosphere, Tamil Nadu',
    category: 'farm-stays',
    farmType: 'Highland Orchard & Tea Garden',
    summary:
      'Two-night countryside immersion with morning tea plucking, orchard walks, and wood-stove meals in the Nilgiri hills.',
    coverImage: IMAGES.farmStayCottage,
    gallery: [IMAGES.farmStayCottage, IMAGES.teaTerraces, IMAGES.woodenVeranda],
    duration: '2 Nights / 3 Days',
    pricingBasis: 'Per cottage per night (enquiry confirmation)',
    indicativePrice: 5400,
    groupSize: '2 – 6 guests',
    capacity: '3 cottages total',
    seasonality: 'September – June',
    suitableAudience: ['Solo & Couples', 'Families'],
    foodAndFacilities: ['All home-cooked meals included', 'Solar hot water', 'Tea veranda'],
    inclusions: [
      'Stone-and-timber cottage stay',
      'Three daily Nilgiri home-cooked meals',
      'Guided morning tea-plucking and orchard walk',
    ],
    exclusions: ['Rail or road transfers from Coimbatore'],
    itinerary: [
      {
        time: 'Day 1',
        activity: 'Afternoon Arrival & Sunset Tea',
        detail: 'Settle into your cottage and taste single-origin oolong on the veranda.',
      },
      {
        time: 'Day 2',
        activity: 'Morning Plucking & Shola Trail',
        detail: 'Walk the upper pear orchard and learn traditional withering and rolling.',
      },
      {
        time: 'Day 3',
        activity: 'Slow Breakfast & Departure',
        detail: 'Unhurried morning with fresh orchard preserves before check-out.',
      },
    ],
    policies: [
      'Manual availability check with host before confirmation.',
    ],
    enquiryStatus: 'Manual availability check',
    verificationLevel: 'Reviewed Host Farm',
    recentlyChecked: '2026-11-19',
  },
];

export const FARM_STAYS: FarmStay[] = [
  {
    slug: 'nilgiri-stone-timber-cottage',
    title: 'Nilgiri Stone & Timber Orchard Cottage',
    farmSlug: 'nilgiri-mist-orchard-sanctuary',
    farmName: 'Nilgiri Mist Orchard & Tea Sanctuary',
    district: 'Kotagiri, Nilgiris',
    region: 'Nilgiri Biosphere, Tamil Nadu',
    unitType: 'Independent Stone & Timber Cottage (2 units)',
    occupancy: '2 Adults + 1 Child per cottage',
    indicativeTariff: '₹5,400 / night (inclusive of all meals)',
    summary:
      'Hand-built local granite and reclaimed timber cottages overlooking pear orchards and misty eastern valleys.',
    coverImage: IMAGES.farmStayCottage,
    gallery: [IMAGES.farmStayCottage, IMAGES.woodenVeranda, IMAGES.teaTerraces],
    amenities: [
      'Private garden veranda',
      'Solar-heated en-suite bath',
      'Wood-burning hearth (winter)',
      'Organic cotton linens',
      'Botanical library access',
    ],
    meals:
      'All three meals included — seasonal Nilgiri vegetables, millet dosas, estate tea, and orchard preserves cooked fresh by the host kitchen.',
    checkIn: '1:00 PM',
    checkOut: '11:00 AM',
    rules: [
      'No loud music or outdoor speakers.',
      'Plastic-free premises; refillable glass water bottles provided.',
      'Smoke-free interiors.',
    ],
    cancellationSummary:
      'Full refund or date shift for cancellations 7+ days prior to confirmed check-in.',
    verificationLevel: 'Reviewed Host Farm',
  },
  {
    slug: 'sahya-earth-courtyard-suite',
    title: 'Sahya Earth-Plaster Courtyard House',
    farmSlug: 'sahya-living-soil-farm',
    farmName: 'Sahya Living Soil & Dairy Homestead',
    district: 'Mulshi, Pune',
    region: 'Sahyadri Foothills, Maharashtra',
    unitType: 'Lime-Plastered Mud & Stone Suite (2 units)',
    occupancy: 'Up to 4 guests per suite',
    indicativeTariff: '₹4,800 / night (breakfast & dinner included)',
    summary:
      'Naturally cooled lime-and-earth suites facing a central mango courtyard and morning grazing pastures.',
    coverImage: IMAGES.woodenVeranda,
    gallery: [IMAGES.woodenVeranda, IMAGES.farmOrchard, IMAGES.dairyPasture],
    amenities: [
      'Cross-ventilated earth architecture',
      'Shaded sit-out overlooking pasture',
      'Hot water via solar heater',
      'Morning farm walk included',
    ],
    meals:
      'Includes farm breakfast and home-style Maharashtrian dinner prepared with organic dairy and seasonal harvest.',
    checkIn: '12:30 PM',
    checkOut: '10:30 AM',
    rules: [
      'Pets welcome with prior host coordination.',
      'Respectful distance from newborn calves during morning hours.',
    ],
    cancellationSummary:
      '50% adjustment or reschedule for requests 5–7 days prior; full refund 7+ days prior.',
    verificationLevel: 'Field-Verified Partner',
  },
];

export const WORKSHOPS: Workshop[] = [
  {
    slug: 'regenerative-composting-kitchen-garden-craft',
    title: 'Regenerative Composting & Kitchen Garden Craft',
    topic: 'Soil Microbiology & Home Food Systems',
    farmSlug: 'sahya-living-soil-farm',
    farmName: 'Sahya Living Soil & Dairy Homestead',
    district: 'Mulshi, Pune',
    facilitator: 'Dr. Meera Deshmukh & Raghav Kulkarni',
    facilitatorBio:
      'Soil ecologist and 14-year natural farming practitioner mentoring urban and rural growers across Maharashtra.',
    duration: '6 hours (1 full day)',
    language: 'English & Marathi',
    materialsIncluded: [
      'Heirloom vegetable seed starter kit',
      'Microbial culture sample',
      'Printed 24-page field guide',
    ],
    capacity: '16 participants maximum',
    indicativeFee: '₹2,400 per participant',
    summary:
      'Master thermal composting, living mulches, and natural pest balance through hands-on bed building.',
    coverImage: IMAGES.soilHands,
    learningOutcomes: [
      'Balance green and brown biomass for odour-free aerobic compost',
      'Prepare liquid bio-fertilizers using local farm ingredients',
      'Design a 4-season raised bed suited to Indian monsoon cycles',
    ],
    verificationLevel: 'Field-Verified Partner',
  },
  {
    slug: 'agroforestry-pollinator-design-intensive',
    title: 'Shade Agroforestry & Native Pollinator Design',
    topic: 'Multi-Tier Canopy & Apiculture',
    farmSlug: 'kaveri-shade-coffee-estate',
    farmName: 'Kaveri Shade Coffee & Spice Estate',
    district: 'Kodagu (Coorg)',
    region: 'Western Ghats, Karnataka',
    facilitator: 'Karthik Bopanna',
    facilitatorBio:
      'Third-generation shade coffee grower and Western Ghats stingless bee conservationist.',
    duration: '2 Days (Weekend Field Intensive)',
    language: 'English & Kannada',
    materialsIncluded: [
      'Agroforestry canopy mapping workbook',
      'Native pollinator plant checklist',
      'Estate coffee & honey tasting notes',
    ],
    capacity: '12 participants maximum',
    indicativeFee: '₹4,200 per participant',
    summary:
      'Learn how multi-layer tree canopies protect soil moisture, support native stingless bees, and stabilize farm incomes.',
    coverImage: IMAGES.botanicalGarden,
    learningOutcomes: [
      'Map root and canopy strata for perennial spice and fruit systems',
      'Identify habitat needs of native Apis cerana and stingless bees',
      'Design contour rainwater trenches for sloped terrain',
    ],
    verificationLevel: 'Field-Verified Partner',
  } as Workshop & { region?: string },
];

export const CSR_PROJECTS: CSRProject[] = [
  {
    slug: 'palakkad-watershed-agroforestry-corridor',
    title: 'Palakkad Rainwater & Native Agroforestry Corridor',
    category: 'Watershed & Soil',
    district: 'Palakkad',
    state: 'Kerala',
    implementingOrganisation: 'Gramya Ecological Trust',
    summary:
      'Restoring 180 hectares of degraded rain-fed farmland through contour bunding, check-dam desilting, and native fruit-tree corridors.',
    coverImage: IMAGES.watershedHills,
    objectives: [
      'Improve groundwater recharge across 14 rain-shadow hamlets',
      'Establish multi-species mango, jackfruit, and tamarind borders for smallholder resilience',
      'Train village youth collectives in soil moisture monitoring',
    ],
    reviewedInfo: [
      { label: 'Project Status', value: 'Active Phase II (2025–2027)' },
      { label: 'Geography', value: 'Attappady & Palakkad Gap, Kerala' },
      { label: 'Documentation', value: 'Quarterly field logs & watershed maps reviewed' },
      { label: 'Collaboration Mode', value: 'Institutional CSR enquiry & field-visit routing' },
    ],
    verificationNote:
      'Our platform routes CSR enquiries directly to the implementing organisation after verifying project documentation. We do not collect donations online.',
  },
  {
    slug: 'cauvery-heritage-seed-network',
    title: 'Cauvery Delta Women-Led Heritage Seed Network',
    category: 'Seed Sovereignty',
    district: 'Thanjavur & Nagapattinam',
    state: 'Tamil Nadu',
    implementingOrganisation: 'Nila Seed Collective',
    summary:
      'Supporting 65 women-led farmer groups to multiply salt-tolerant and flood-resilient traditional paddy varieties.',
    coverImage: IMAGES.ricePaddies,
    objectives: [
      'Expand decentralized community seed banks across 8 delta blocks',
      'Document germination rates and seasonal yield resilience',
      'Connect smallholder collectives with regional ecological markets',
    ],
    reviewedInfo: [
      { label: 'Project Status', value: 'Active (2024–2026)' },
      { label: 'Geography', value: 'Cauvery Delta, Tamil Nadu' },
      { label: 'Documentation', value: 'Annual seed ledger & collective records reviewed' },
      { label: 'Collaboration Mode', value: 'CSR grant routing & immersion visits' },
    ],
    verificationNote:
      'All project summaries reflect reviewed field documentation provided by the implementing collective.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Our biology students spent five hours in the Thanjavur paddy wetlands and came back asking deeper questions about water and soil than any textbook sparked.',
    author: 'Ananya Sundaram',
    role: 'Head of Environmental Studies, Chennai',
  },
  {
    quote:
      'What stood out was the pace. No crowded tourist buses—just an honest morning with the family who grows the coffee and tends the forest.',
    author: 'Vikramaditya Rao',
    role: 'Family Visitor, Bengaluru',
  },
];
