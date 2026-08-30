export type StateCode = 'NSW' | 'VIC' | 'QLD' | 'WA' | 'SA';
export type CitySlug = 'sydney' | 'melbourne' | 'brisbane' | 'perth' | 'adelaide';
export type AppScope = 'national' | 'state' | 'city';
export type AppPriority = 'essential' | 'recommended' | 'optional';
export type InstallStage = 'before_arrival' | 'first_day' | 'first_week' | 'when_needed';
export type AppCategory =
  | 'Transport'
  | 'Government'
  | 'Renting & Home'
  | 'Jobs & Work'
  | 'Money'
  | 'Health'
  | 'Everyday Life'
  | 'Food'
  | 'Driving';

export interface CatalogueLocation {
  slug: CitySlug;
  city: string;
  state: StateCode;
  stateName: string;
  starterAppIds: string[];
}

export interface AppPlatforms {
  ios?: string;
  android?: string;
  web?: string;
}

export interface CatalogueApp {
  id: string;
  name: string;
  monogram: string;
  colour: string;
  icon?: string;
  category: AppCategory;
  scope: AppScope;
  states?: StateCode[];
  cities?: CitySlug[];
  priority: AppPriority;
  installStage: InstallStage;
  installLabel?: string;
  platforms: AppPlatforms;
  official: boolean;
  publisher: string;
  shortDescription: string;
  whyYouNeedIt: string;
  reviewedOn: string;
  rank: number;
}

export const LOCATIONS: CatalogueLocation[] = [
  {
    slug: 'sydney', city: 'Sydney', state: 'NSW', stateName: 'New South Wales',
    starterAppIds: ['opal-travel', 'service-nsw', 'google-maps', 'realestate', 'seek', 'mygov'],
  },
  {
    slug: 'melbourne', city: 'Melbourne', state: 'VIC', stateName: 'Victoria',
    starterAppIds: ['ptv', 'service-victoria', 'google-maps', 'realestate', 'seek', 'mygov'],
  },
  {
    slug: 'brisbane', city: 'Brisbane', state: 'QLD', stateName: 'Queensland',
    starterAppIds: ['translink', 'google-maps', 'mygov', 'realestate', 'seek', 'healthdirect'],
  },
  {
    slug: 'perth', city: 'Perth', state: 'WA', stateName: 'Western Australia',
    starterAppIds: ['transperth', 'servicewa', 'google-maps', 'realestate', 'seek', 'mygov'],
  },
  {
    slug: 'adelaide', city: 'Adelaide', state: 'SA', stateName: 'South Australia',
    starterAppIds: ['adelaide-metro', 'google-maps', 'mygov', 'realestate', 'seek', 'healthdirect'],
  },
];

export const CATEGORIES: Array<'Start here' | AppCategory> = [
  'Start here',
  'Transport',
  'Government',
  'Renting & Home',
  'Jobs & Work',
  'Money',
  'Health',
  'Everyday Life',
  'Food',
  'Driving',
];

export const PRIORITY_LABELS: Record<AppPriority, string> = {
  essential: 'Essential',
  recommended: 'Recommended',
  optional: 'Optional',
};

export const INSTALL_LABELS: Record<InstallStage, string> = {
  before_arrival: 'Before you arrive',
  first_day: 'First day',
  first_week: 'First week',
  when_needed: 'When needed',
};

export const CATALOGUE_APPS: CatalogueApp[] = [
  {
    id: 'google-maps', name: 'Google Maps', monogram: 'GM', colour: '#4285f4', icon: '/app-icons/google-maps.svg', category: 'Everyday Life',
    scope: 'national', priority: 'essential', installStage: 'before_arrival', rank: 1,
    platforms: { web: 'https://maps.google.com/' }, official: false, publisher: 'Google',
    shortDescription: 'Maps, directions, local businesses and public transport routes.',
    whyYouNeedIt: 'Save your first address and a few important places before you land. It makes an unfamiliar city much easier to navigate.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'opal-travel', name: 'Opal Travel', monogram: 'OP', colour: '#ef4b8c', icon: '/app-icons/opal-travel.jpg', category: 'Transport',
    scope: 'state', states: ['NSW'], priority: 'essential', installStage: 'first_day', rank: 2,
    platforms: { ios: 'https://apps.apple.com/au/app/opal-travel/id941006607', web: 'https://transportnsw.info/plan/transport-apps/opal-travel-app' },
    official: true, publisher: 'Transport for NSW',
    shortDescription: 'Plan trips, check departures and manage Opal or contactless travel.',
    whyYouNeedIt: 'You will probably use it immediately for trains, buses, ferries and light rail around Sydney.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'tripview', name: 'TripView', monogram: 'TV', colour: '#0084ff', icon: '/app-icons/tripview.jpg', category: 'Transport',
    scope: 'state', states: ['NSW', 'VIC'], priority: 'essential', installStage: 'first_day', rank: 3,
    platforms: { ios: 'https://apps.apple.com/au/app/tripview-lite/id312351270', web: 'https://www.tripview.com.au/' },
    official: false, publisher: 'Grof Software',
    shortDescription: 'Real-time public transport timetables for Sydney trains, buses, ferries and light rail.',
    whyYouNeedIt: 'The gold standard for Sydney commuters. It gives precise platform departures, live delays, trackwork notices and train carriage occupancy.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'service-nsw', name: 'Service NSW', monogram: 'NSW', colour: '#002664', icon: '/app-icons/service-nsw.jpg', category: 'Government',
    scope: 'state', states: ['NSW'], priority: 'essential', installStage: 'first_week', rank: 4,
    platforms: { ios: 'https://apps.apple.com/au/app/service-nsw/id577283433', web: 'https://www.service.nsw.gov.au/services/service-nsw-mobile-app' },
    official: true, publisher: 'NSW Government',
    shortDescription: 'NSW licences, registrations, credentials and services in one place.',
    whyYouNeedIt: 'It becomes the practical front door to NSW Government once you start driving or using state services.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'mygov', name: 'myGov', monogram: 'my', colour: '#254f90', icon: '/app-icons/mygov.jpg', category: 'Government',
    scope: 'national', priority: 'essential', installStage: 'first_week', rank: 5,
    platforms: { ios: 'https://apps.apple.com/au/app/mygov/id938033081', web: 'https://my.gov.au/en/about/help/mygov-app' },
    official: true, publisher: 'Australian Government',
    shortDescription: 'Access linked Australian Government services and official messages.',
    whyYouNeedIt: 'You may use it for Medicare, tax and other government services once you are eligible. Use only the official app or my.gov.au.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'realestate', name: 'realestate.com.au', monogram: 'REA', colour: '#e4002b', icon: '/app-icons/realestate.jpg', category: 'Renting & Home',
    scope: 'national', priority: 'essential', installStage: 'when_needed', installLabel: 'When house hunting', rank: 6,
    platforms: { ios: 'https://apps.apple.com/au/app/realestate-com-au-property/id404667893', web: 'https://www.realestate.com.au/rent/' },
    official: false, publisher: 'REA Group',
    shortDescription: 'Search rentals and compare prices, inspections and suburbs.',
    whyYouNeedIt: 'It is one of the main places Australians look for rentals. Verify the agent before sending documents or money.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'seek', name: 'SEEK', monogram: 'S', colour: '#e31b95', icon: '/app-icons/seek.jpg', category: 'Jobs & Work',
    scope: 'national', priority: 'essential', installStage: 'when_needed', installLabel: 'When job hunting', rank: 7,
    platforms: { ios: 'https://apps.apple.com/au/app/seek-jobs-search-employment/id520400855', web: 'https://www.seek.com.au/' },
    official: false, publisher: 'SEEK',
    shortDescription: 'Search Australian jobs, save roles and track applications.',
    whyYouNeedIt: 'A practical first stop for professional and casual work. Check that each role fits your visa conditions.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'bom-weather', name: 'BOM Weather', monogram: 'BOM', colour: '#00477f', icon: '/app-icons/bom-weather.jpg', category: 'Everyday Life',
    scope: 'national', priority: 'recommended', installStage: 'before_arrival', rank: 8,
    platforms: { ios: 'https://apps.apple.com/au/app/bom-weather/id1116631799', web: 'https://www.bom.gov.au/' },
    official: true, publisher: 'Bureau of Meteorology',
    shortDescription: 'Official Australian rain radar, hourly forecasts and severe weather warnings.',
    whyYouNeedIt: 'Sydney weather can shift quickly with southerly busters and intense rain. The Bureau of Meteorology radar is Australia’s most trusted source.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'emergency-plus', name: 'Emergency Plus', monogram: 'E+', colour: '#ed1c24', icon: '/app-icons/emergency-plus.jpg', category: 'Health',
    scope: 'national', priority: 'recommended', installStage: 'before_arrival', rank: 9,
    platforms: { ios: 'https://apps.apple.com/au/app/emergency-plus/id691814685', web: 'https://www.triplezero.gov.au/triple-zero/other-emergency-numbers' },
    official: true, publisher: 'National Triple Zero Awareness Work Group',
    shortDescription: 'Shows your location and the right Australian emergency number.',
    whyYouNeedIt: 'Explaining an unfamiliar location is hard in an emergency. It does not replace Triple Zero—call 000 when life is at risk.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'hazards-near-me', name: 'Hazards Near Me NSW', monogram: 'HNM', colour: '#c2410c', icon: '/app-icons/hazards-near-me.jpg', category: 'Health',
    scope: 'state', states: ['NSW'], priority: 'recommended', installStage: 'first_week', rank: 10,
    platforms: { ios: 'https://apps.apple.com/au/app/hazards-near-me-nsw/id370891827', web: 'https://www.nsw.gov.au/emergency/hazards-near-me' },
    official: true, publisher: 'NSW Rural Fire Service',
    shortDescription: 'Official emergency alerts for bushfires, floods, storms and tsunamis across NSW.',
    whyYouNeedIt: 'Delivers real-time emergency watch zones and evacuation warnings directly from the NSW RFS and SES during extreme weather events.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'anytrip', name: 'AnyTrip', monogram: 'AT', colour: '#2563eb', icon: '/app-icons/anytrip.jpg', category: 'Transport',
    scope: 'state', states: ['NSW'], priority: 'recommended', installStage: 'first_week', rank: 11,
    platforms: { ios: 'https://apps.apple.com/au/app/anytrip/id1399434407', web: 'https://anytrip.com.au/' },
    official: false, publisher: 'AnyTrip',
    shortDescription: 'Live map tracking of Sydney trains, buses, ferries, light rail and metros.',
    whyYouNeedIt: 'A cult-favourite underdog tool showing real-time GPS vehicle positions on a live map, including vehicle air conditioning and carriage crowding levels.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'domain', name: 'Domain', monogram: 'D', colour: '#0d8c76', icon: '/app-icons/domain.jpg', category: 'Renting & Home',
    scope: 'national', priority: 'recommended', installStage: 'when_needed', installLabel: 'When house hunting', rank: 12,
    platforms: { ios: 'https://apps.apple.com/au/app/domain-real-estate-property/id319908646', web: 'https://www.domain.com.au/rent/' },
    official: false, publisher: 'Domain Group',
    shortDescription: 'Property search with inspections, alerts and suburb information.',
    whyYouNeedIt: 'Not every rental appears on every platform, so it is a useful second place to check.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'flatmates', name: 'Flatmates.com.au', monogram: 'FM', colour: '#ff6b35', icon: '/app-icons/flatmates.svg', category: 'Renting & Home',
    scope: 'national', priority: 'recommended', installStage: 'when_needed', installLabel: 'When house hunting', rank: 13,
    platforms: { web: 'https://flatmates.com.au/' }, official: false, publisher: 'Flatmates.com.au',
    shortDescription: 'Find rooms, share houses and potential housemates.',
    whyYouNeedIt: 'Useful when a full rental is too expensive or you want a shorter first step. Meet safely and check the address before paying.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'linkedin', name: 'LinkedIn', monogram: 'in', colour: '#0a66c2', icon: '/app-icons/linkedin.svg', category: 'Jobs & Work',
    scope: 'national', priority: 'recommended', installStage: 'when_needed', installLabel: 'When job hunting', rank: 14,
    platforms: { web: 'https://www.linkedin.com/jobs/' }, official: false, publisher: 'LinkedIn',
    shortDescription: 'Build a local professional network and search advertised roles.',
    whyYouNeedIt: 'Australian recruiters use it heavily. Update your location and work rights so employers see the right information.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'beachsafe', name: 'Beachsafe', monogram: 'BS', colour: '#0284c7', icon: '/app-icons/beachsafe.jpg', category: 'Everyday Life',
    scope: 'national', priority: 'recommended', installStage: 'first_week', rank: 15,
    platforms: { ios: 'https://apps.apple.com/au/app/beachsafe/id366198307', web: 'https://beachsafe.org.au/' },
    official: true, publisher: 'Surf Life Saving Australia',
    shortDescription: 'Lifeguard patrol hours, rip current hazard ratings and surf conditions across Australia.',
    whyYouNeedIt: 'An essential coastal companion for Sydney. It shows which beaches have active lifeguard patrols, where dangerous rip currents are, and safe swimming zones.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'healthdirect', name: 'healthdirect', monogram: 'HD', colour: '#007f8b', icon: '/app-icons/healthdirect.svg', category: 'Health',
    scope: 'national', priority: 'recommended', installStage: 'before_arrival', rank: 16,
    platforms: { web: 'https://www.healthdirect.gov.au/' }, official: true, publisher: 'Healthdirect Australia',
    shortDescription: 'Trusted health advice and a service finder for care nearby.',
    whyYouNeedIt: 'Use it to find health services or understand what kind of care you need. Call 000 for a life-threatening emergency.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'hotdoc', name: 'HotDoc', monogram: 'HD', colour: '#16a34a', icon: '/app-icons/hotdoc.svg', category: 'Health',
    scope: 'national', priority: 'recommended', installStage: 'first_week', rank: 17,
    platforms: { ios: 'https://apps.apple.com/au/app/hotdoc/id864987093', web: 'https://www.hotdoc.com.au/' },
    official: false, publisher: 'HotDoc',
    shortDescription: 'Book appointments with local GPs, dentists, telehealth doctors and specialists.',
    whyYouNeedIt: 'The standard appointment booking app used by most medical clinics in Sydney, making it easy to find bulk-billing GPs and same-day consultations.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'auspost', name: 'AusPost', monogram: 'AP', colour: '#dc2626', icon: '/app-icons/auspost.svg', category: 'Everyday Life',
    scope: 'national', priority: 'recommended', installStage: 'first_week', rank: 18,
    platforms: { ios: 'https://apps.apple.com/au/app/auspost-app/id398299867', web: 'https://auspost.com.au/' },
    official: true, publisher: 'Australia Post',
    shortDescription: 'Parcel delivery tracking, notifications and free 24/7 parcel locker access.',
    whyYouNeedIt: 'Vital for safely receiving identity documents, cards and online parcels without worrying about missed deliveries or unattended apartment lobbies.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'linkt', name: 'Linkt', monogram: 'LK', colour: '#ea580c', icon: '/app-icons/linkt.svg', category: 'Driving',
    scope: 'state', states: ['NSW', 'VIC', 'QLD'], priority: 'recommended', installStage: 'when_needed', installLabel: 'When using toll roads', rank: 19,
    platforms: { ios: 'https://apps.apple.com/au/app/linkt/id1256338421', web: 'https://www.linkt.com.au/' },
    official: false, publisher: 'Transurban',
    shortDescription: 'Manage toll road accounts and passes for Sydney motorways, tunnels and bridges.',
    whyYouNeedIt: 'Sydney has extensive cashless toll roads (M2, M4, M5, M8, NorthConnex, Harbour Tunnel). An account prevents costly administration notice fees.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'live-traffic', name: 'Live Traffic NSW', monogram: 'LT', colour: '#ea580c', icon: '/app-icons/live-traffic.jpg', category: 'Driving',
    scope: 'state', states: ['NSW'], priority: 'optional', installStage: 'when_needed', installLabel: 'When driving in NSW', rank: 20,
    platforms: { ios: 'https://apps.apple.com/au/app/live-traffic-nsw/id442143890', web: 'https://www.livetraffic.com/' },
    official: true, publisher: 'Transport for NSW',
    shortDescription: 'Real-time road closures, crash incidents, hazard maps and live traffic cameras.',
    whyYouNeedIt: 'Provides official traffic alerts and live camera feeds across Sydney arterial roads and regional highways to avoid sudden closures and major delays.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'parknpay', name: 'Park\'nPay', monogram: 'PNP', colour: '#0f766e', icon: '/app-icons/parknpay.svg', category: 'Driving',
    scope: 'state', states: ['NSW'], priority: 'optional', installStage: 'when_needed', installLabel: 'When parking in Sydney', rank: 21,
    platforms: { ios: 'https://apps.apple.com/au/app/parknpay/id1477747833', web: 'https://parknpay.nsw.gov.au/' },
    official: true, publisher: 'NSW Department of Customer Service',
    shortDescription: 'Find, pay for and extend street parking across Sydney council areas from your phone.',
    whyYouNeedIt: 'An official NSW app that saves you running back to feed physical meters and helps find EV charging points and accessible parking bays.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'toilet-map', name: 'National Public Toilet Map', monogram: 'TM', colour: '#0d9488', icon: '/app-icons/toilet-map.jpg', category: 'Everyday Life',
    scope: 'national', priority: 'optional', installStage: 'when_needed', rank: 22,
    platforms: { ios: 'https://apps.apple.com/au/app/national-public-toilet-map/id323269586', web: 'https://toiletmap.gov.au/' },
    official: true, publisher: 'Australian Department of Health and Aged Care',
    shortDescription: 'Map of 23,000+ public toilets with accessibility, key access and baby change details.',
    whyYouNeedIt: 'A quiet lifesaver when walking Sydney coastal tracks, exploring unfamiliar suburbs, or travelling on day trips.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'fuelcheck', name: 'FuelCheck', monogram: 'FC', colour: '#f7c500', icon: '/app-icons/fuelcheck.jpg', category: 'Driving',
    scope: 'state', states: ['NSW'], priority: 'optional', installStage: 'when_needed', installLabel: 'When you start driving', rank: 23,
    platforms: { ios: 'https://apps.apple.com/au/app/nsw-fuelcheck/id1266569551', web: 'https://www.fairtrading.nsw.gov.au/help-centre/online-tools/fuelcheck' },
    official: true, publisher: 'NSW Government',
    shortDescription: 'Compare current fuel prices across NSW and the ACT.',
    whyYouNeedIt: 'Fuel prices can vary sharply between nearby stations. Check the displayed pump price before filling.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'moneysmart', name: 'Moneysmart', monogram: 'MS', colour: '#1b5e55', icon: '/app-icons/moneysmart.svg', category: 'Money',
    scope: 'national', priority: 'recommended', installStage: 'first_week', rank: 24,
    platforms: { web: 'https://moneysmart.gov.au/' }, official: true, publisher: 'Australian Securities and Investments Commission',
    shortDescription: 'Plain-English guidance on banking, budgets, scams and money in Australia.',
    whyYouNeedIt: 'A trustworthy place to learn local money basics without being sold a financial product.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'woolworths', name: 'Woolworths', monogram: 'W', colour: '#67a321', icon: '/app-icons/woolworths.svg', category: 'Food',
    scope: 'national', priority: 'optional', installStage: 'first_week', rank: 25,
    platforms: { web: 'https://www.woolworths.com.au/' }, official: false, publisher: 'Woolworths Group',
    shortDescription: 'Browse groceries, compare prices and arrange delivery or pickup.',
    whyYouNeedIt: 'Useful for planning a first grocery shop and checking what everyday items cost locally.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'coles', name: 'Coles', monogram: 'C', colour: '#e01a22', icon: '/app-icons/coles.svg', category: 'Food',
    scope: 'national', priority: 'optional', installStage: 'first_week', rank: 26,
    platforms: { web: 'https://www.coles.com.au/' }, official: false, publisher: 'Coles Group',
    shortDescription: 'Browse groceries, compare prices and arrange delivery or pickup.',
    whyYouNeedIt: 'Checking both major supermarkets can help you compare prices and find the closest pickup option.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'eatclub', name: 'EatClub', monogram: 'EC', colour: '#ea580c', icon: '/app-icons/eatclub.svg', category: 'Food',
    scope: 'national', priority: 'optional', installStage: 'when_needed', rank: 27,
    platforms: { ios: 'https://apps.apple.com/au/app/eatclub-live-restaurant-deals/id1257457788', web: 'https://eatclub.com.au/' },
    official: false, publisher: 'EatClub',
    shortDescription: 'Live restaurant deals with 20% to 50% off dine-in and takeaway at Sydney venues.',
    whyYouNeedIt: 'A favourite local dining underdog to explore Sydney restaurants, cafes, and bars on a budget with real-time off-peak discounts.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'snap-send-solve', name: 'Snap Send Solve', monogram: 'SSS', colour: '#2563eb', icon: '/app-icons/snap-send-solve.svg', category: 'Everyday Life',
    scope: 'national', priority: 'optional', installStage: 'when_needed', rank: 28,
    platforms: { ios: 'https://apps.apple.com/au/app/snap-send-solve/id377854149', web: 'https://www.snapsendsolve.com/' },
    official: false, publisher: 'Snap Send Solve',
    shortDescription: 'Report local community issues like dumped rubbish, broken footpaths and streetlight faults.',
    whyYouNeedIt: 'Sydney comprises dozens of separate local municipal councils. This underdog tool geo-locates the issue and routes it straight to the responsible authority.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'return-and-earn', name: 'Return and Earn', monogram: 'R&E', colour: '#059669', icon: '/app-icons/return-and-earn.svg', category: 'Everyday Life',
    scope: 'state', states: ['NSW'], priority: 'optional', installStage: 'when_needed', rank: 29,
    platforms: { ios: 'https://apps.apple.com/au/app/return-and-earn/id1313783424', web: 'https://returnandearn.org.au/' },
    official: true, publisher: 'NSW EPA & TOMRA Cleanaway',
    shortDescription: 'Locate 10¢ container deposit return machines across NSW and receive direct bank payouts.',
    whyYouNeedIt: 'Recycle bottles and cans at reverse vending machines across Sydney to earn instant cash refunds directly to your bank account.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'unidays', name: 'UNiDAYS', monogram: 'UD', colour: '#111827', icon: '/app-icons/unidays.svg', category: 'Everyday Life',
    scope: 'national', priority: 'recommended', installStage: 'first_week', installLabel: 'For students', rank: 30,
    platforms: { ios: 'https://apps.apple.com/au/app/unidays-student-discounts/id599608562', web: 'https://www.myunidays.com/' },
    official: false, publisher: 'UNiDAYS',
    shortDescription: 'Verified student discounts on tech, fashion, food and entertainment.',
    whyYouNeedIt: 'Use your university or TAFE student email to get 10%–20% discounts on Apple, Samsung, ASOS, Nike and streaming services across Australia.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'student-edge', name: 'Student Edge', monogram: 'SE', colour: '#e11d48', icon: '/app-icons/student-edge.svg', category: 'Jobs & Work',
    scope: 'national', priority: 'recommended', installStage: 'first_week', installLabel: 'For students', rank: 31,
    platforms: { ios: 'https://apps.apple.com/au/app/student-edge/id875631245', web: 'https://studentedge.org/' },
    official: false, publisher: 'Student Edge',
    shortDescription: 'Australian student discounts, retail deals, student jobs and study tips.',
    whyYouNeedIt: 'Offers exclusive Australian student savings on petrol, movie tickets, fast food, and lists flexible casual jobs for students.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'lost-on-campus', name: 'Lost On Campus', monogram: 'LOC', colour: '#2563eb', icon: '/app-icons/lost-on-campus.svg', category: 'Everyday Life',
    scope: 'national', priority: 'recommended', installStage: 'before_arrival', installLabel: 'For uni & TAFE students', rank: 32,
    platforms: { ios: 'https://apps.apple.com/au/app/lost-on-campus/id495094363', web: 'https://studentvip.com.au/' },
    official: false, publisher: 'StudentVIP',
    shortDescription: 'Detailed interactive maps of Australian university and TAFE campuses.',
    whyYouNeedIt: 'Locate hidden lecture halls, tutorial rooms, student microwave stations, quiet study desks, and campus coffee spots across Sydney universities.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'wise', name: 'Wise', monogram: 'W', colour: '#9fe870', icon: '/app-icons/wise.svg', category: 'Money',
    scope: 'national', priority: 'recommended', installStage: 'before_arrival', installLabel: 'For money transfers', rank: 33,
    platforms: { ios: 'https://apps.apple.com/au/app/wise-ex-transferwise/id612261027', web: 'https://wise.com/' },
    official: false, publisher: 'Wise Payments',
    shortDescription: 'Low-cost international money transfers, multi-currency accounts and debit cards.',
    whyYouNeedIt: 'Essential for international students and migrants to pay tuition, convert foreign funds, and receive money in AUD with real mid-market exchange rates.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'half-price', name: 'Half Price: Grocery Deals', monogram: '½P', colour: '#16a34a', icon: '/app-icons/half-price.svg', category: 'Food',
    scope: 'national', priority: 'recommended', installStage: 'first_week', installLabel: 'Budget groceries', rank: 34,
    platforms: { ios: 'https://apps.apple.com/au/app/half-price-grocery-deals/id1450254256', web: 'https://www.halfpriceapp.com/' },
    official: false, publisher: 'Half Price App',
    shortDescription: 'Track 50% off weekly half-price supermarket specials at Coles and Woolworths.',
    whyYouNeedIt: 'Major Australian supermarkets rotate deep 50% discounts every Wednesday. Checking weekly specials cuts your pantry and grocery spending in half.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'too-good-to-go', name: 'Too Good To Go', monogram: 'TGTG', colour: '#006241', icon: '/app-icons/too-good-to-go.svg', category: 'Food',
    scope: 'national', priority: 'optional', installStage: 'when_needed', installLabel: 'Cheap & surplus eats', rank: 35,
    platforms: { ios: 'https://apps.apple.com/au/app/too-good-to-go-end-food-waste/id1060683933', web: 'https://www.toogoodtogo.com/en-au' },
    official: false, publisher: 'Too Good To Go',
    shortDescription: 'Buy surplus meals, bakery items and groceries from local cafes and bakeries at big discounts.',
    whyYouNeedIt: 'A great way for students and budget-conscious eaters in Sydney to pick up high-quality surplus meals from local bakeries and eateries for a fraction of the price.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'gumtree', name: 'Gumtree', monogram: 'GT', colour: '#589738', icon: '/app-icons/gumtree.svg', category: 'Renting & Home',
    scope: 'national', priority: 'recommended', installStage: 'first_week', installLabel: 'For second-hand & freebies', rank: 36,
    platforms: { ios: 'https://apps.apple.com/au/app/gumtree-buy-sell-save/id342416997', web: 'https://www.gumtree.com.au/' },
    official: false, publisher: 'Gumtree AU',
    shortDescription: 'Classifieds for second-hand furniture, freebies, appliances, and room sublets.',
    whyYouNeedIt: 'A classic way to furnish a new apartment cheaply using the "Freebies" section. Always inspect in person and never send money or security bonds before seeing the item or room.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'airtasker', name: 'Airtasker', monogram: 'ATK', colour: '#008be5', icon: '/app-icons/airtasker.svg', category: 'Jobs & Work',
    scope: 'national', priority: 'recommended', installStage: 'first_week', installLabel: 'For casual gig work', rank: 37,
    platforms: { ios: 'https://apps.apple.com/au/app/airtasker/id509374000', web: 'https://www.airtasker.com/' },
    official: false, publisher: 'Airtasker',
    shortDescription: 'Local task marketplace to find flexible casual work or hire help with moving and cleaning.',
    whyYouNeedIt: 'A popular Australian marketplace to earn immediate cash flow through local tasks (removals, deliveries, assembling furniture). Ensure any tasks align with your visa work conditions.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'ozbargain', name: 'OzBargain', monogram: 'OZB', colour: '#d8370d', icon: '/app-icons/ozbargain.svg', category: 'Money',
    scope: 'national', priority: 'recommended', installStage: 'first_week', installLabel: 'For verified bargains', rank: 38,
    platforms: { web: 'https://www.ozbargain.com.au/' },
    official: false, publisher: 'OzBargain Community',
    shortDescription: 'Australia’s largest community deal-sharing site for cheap mobile plans, tech and groceries.',
    whyYouNeedIt: 'A fiercely independent community where locals post and vote on genuine discounts. The best place to find low-cost SIM-only mobile plans, banking offers, and clearance deals.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'ptv', name: 'PTV', monogram: 'PTV', colour: '#5b2f91', icon: '/app-icons/ptv.svg', category: 'Transport',
    scope: 'state', states: ['VIC'], priority: 'essential', installStage: 'first_day', rank: 2,
    platforms: { web: 'https://transport.vic.gov.au/plan-a-journey/travel-tips-and-resources/mobile-apps-for-public-transport' },
    official: true, publisher: 'Transport Victoria',
    shortDescription: 'Plan Victorian public transport trips, manage myki and see disruptions.',
    whyYouNeedIt: 'It is the official transport app for Melbourne trains, trams and buses, and helps you keep on top of myki.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'service-victoria', name: 'Service Victoria', monogram: 'VIC', colour: '#f15a24', icon: '/app-icons/service-victoria.svg', category: 'Government',
    scope: 'state', states: ['VIC'], priority: 'essential', installStage: 'first_week', rank: 3,
    platforms: { web: 'https://service.vic.gov.au/app' }, official: true, publisher: 'Victorian Government',
    shortDescription: 'Victorian services, digital credentials and common state transactions.',
    whyYouNeedIt: 'Use it for services such as a digital driver licence, checks, registrations and government information.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'translink', name: 'Translink', monogram: 'TL', colour: '#123b66', icon: '/app-icons/translink.svg', category: 'Transport',
    scope: 'state', states: ['QLD'], priority: 'essential', installStage: 'first_day', rank: 2,
    platforms: { web: 'https://translink.com.au/plan-your-journey/translink-app' }, official: true, publisher: 'Queensland Government',
    shortDescription: 'Plan Queensland public transport trips and follow services in real time.',
    whyYouNeedIt: 'It is the official planner for Brisbane buses, trains and ferries, with departures and network updates.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'transperth', name: 'Transperth', monogram: 'TP', colour: '#0078be', icon: '/app-icons/transperth.svg', category: 'Transport',
    scope: 'state', states: ['WA'], priority: 'essential', installStage: 'first_day', rank: 2,
    platforms: { web: 'https://www.transperth.wa.gov.au/App/news' }, official: true, publisher: 'Public Transport Authority of WA',
    shortDescription: 'Plan and track Perth trains, buses and ferries with live updates.',
    whyYouNeedIt: 'It is the official Perth transport app and can also help manage SmartRider and service alerts.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'servicewa', name: 'ServiceWA', monogram: 'WA', colour: '#d14424', icon: '/app-icons/servicewa.svg', category: 'Government',
    scope: 'state', states: ['WA'], priority: 'essential', installStage: 'first_week', rank: 3,
    platforms: { web: 'https://www.wa.gov.au/organisation/servicewa/servicewa-app/about-the-servicewa-app' },
    official: true, publisher: 'Western Australian Government',
    shortDescription: 'Connect to WA Government services, information and digital features.',
    whyYouNeedIt: 'It puts useful WA services in one place. Some secure features need a Digital ID, but many do not.',
    reviewedOn: '2026-08-30',
  },
  {
    id: 'adelaide-metro', name: 'Adelaide Metro Buy & Go', monogram: 'AM', colour: '#d52b1e', icon: '/app-icons/adelaide-metro.svg', category: 'Transport',
    scope: 'state', states: ['SA'], priority: 'essential', installStage: 'first_day', rank: 2,
    platforms: { web: 'https://www.adelaidemetro.com.au/how-to-use-public-transport/public-transport-apps' },
    official: true, publisher: 'Government of South Australia',
    shortDescription: 'Buy and activate tickets for Adelaide buses, trains and trams.',
    whyYouNeedIt: 'It is Adelaide Metro’s official ticket app. The same official page also points to current journey-planning options.',
    reviewedOn: '2026-08-30',
  },
];

export function getLocation(slug: string | null | undefined) {
  return LOCATIONS.find((location) => location.slug === slug) ?? LOCATIONS[0];
}

export function appMatchesLocation(app: CatalogueApp, location: CatalogueLocation) {
  if (app.scope === 'national') return true;
  if (app.scope === 'state') return app.states?.includes(location.state) ?? false;
  return app.cities?.includes(location.slug) ?? false;
}

export function getScopeLabel(app: CatalogueApp, location: CatalogueLocation) {
  if (app.scope === 'national') return 'Australia-wide';
  if (app.scope === 'state') return location.stateName;
  return location.city;
}

export function getInstallLabel(app: CatalogueApp) {
  return app.installLabel ?? INSTALL_LABELS[app.installStage];
}

export function getPlatformEntries(app: CatalogueApp) {
  const labels: Record<keyof AppPlatforms, string> = { ios: 'iPhone', android: 'Android', web: 'Website' };
  return (Object.entries(app.platforms) as Array<[keyof AppPlatforms, string]>).map(([platform, url]) => ({
    platform,
    label: labels[platform],
    url,
  }));
}
