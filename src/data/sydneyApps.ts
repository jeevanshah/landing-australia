export type AppTier = 'essential' | 'popular' | 'hidden-gem';
export type AppCategory = 'Government' | 'Transport' | 'Safety' | 'Weather' | 'Housing' | 'Work' | 'Money' | 'Local life';
export type AppPlatform = 'iOS' | 'Android' | 'Web';
export type Audience = 'Everyone' | 'Student' | 'Worker' | 'Working holiday' | 'Family' | 'Renter' | 'Driver';

export interface SydneyApp {
  id: string;
  name: string;
  monogram: string;
  colour: string;
  icon?: string;
  iconSource?: string;
  tier: AppTier;
  category: AppCategory;
  description: string;
  why: string;
  caveat: string;
  cost: string;
  platforms: AppPlatform[];
  audiences: Audience[];
  official: boolean;
  publisher: string;
  location: 'Australia' | 'NSW' | 'Sydney';
  url: string;
  reviewedOn: string;
}

export const CATEGORIES: Array<'All' | AppCategory> = [
  'All', 'Government', 'Transport', 'Safety', 'Weather', 'Housing', 'Work', 'Money', 'Local life',
];

export const TIER_LABELS: Record<AppTier, string> = {
  essential: 'Essential',
  popular: 'Popular',
  'hidden-gem': 'Hidden gem',
};

export const SYDNEY_APPS: SydneyApp[] = [
  {
    id: 'service-nsw', name: 'Service NSW', monogram: 'NSW', colour: '#002664', icon: '/app-icons/service-nsw.jpg', iconSource: 'https://apps.apple.com/au/app/service-nsw/id577283433', tier: 'essential', category: 'Government',
    description: 'NSW licences, registrations, credentials, vouchers and government services in one place.',
    why: 'This becomes the practical front door to NSW Government once you start driving, working in regulated roles or using eligible services.',
    caveat: 'Many features require a MyServiceNSW account and identity checks. You may not need it immediately after arrival.',
    cost: 'Free', platforms: ['iOS', 'Android', 'Web'], audiences: ['Everyone', 'Driver', 'Family'], official: true,
    publisher: 'NSW Government', location: 'NSW', url: 'https://www.service.nsw.gov.au/services/service-nsw-mobile-app', reviewedOn: '2026-08-25',
  },
  {
    id: 'mygov', name: 'myGov', monogram: 'my', colour: '#254f90', icon: '/app-icons/mygov.jpg', iconSource: 'https://apps.apple.com/au/app/mygov/id938033081', tier: 'essential', category: 'Government',
    description: 'Access linked Australian Government services and receive official messages.',
    why: 'Useful when you become eligible to connect services such as Medicare or the Australian Taxation Office.',
    caveat: 'myGov is not the same product as myID. Use only the official app or my.gov.au because government services are frequent scam targets.',
    cost: 'Free', platforms: ['iOS', 'Android', 'Web'], audiences: ['Everyone'], official: true,
    publisher: 'Australian Government', location: 'Australia', url: 'https://my.gov.au/en/about/help/mygov-app', reviewedOn: '2026-08-25',
  },
  {
    id: 'opal-travel', name: 'Opal Travel', monogram: 'OP', colour: '#ef4b8c', icon: '/app-icons/opal-travel.jpg', iconSource: 'https://apps.apple.com/au/app/opal-travel/id941006607', tier: 'essential', category: 'Transport',
    description: 'Plan NSW public transport, view live departures and manage Opal or contactless trips.',
    why: 'It combines the official trip planner, service alerts, fare activity and stop reminders for Sydney transport.',
    caveat: 'You do not need an Opal card for most adult fares; the same contactless card or device can usually tap on and off.',
    cost: 'Free', platforms: ['iOS', 'Android', 'Web'], audiences: ['Everyone', 'Student', 'Worker'], official: true,
    publisher: 'Transport for NSW', location: 'NSW', url: 'https://transportnsw.info/plan/transport-apps/opal-travel-app', reviewedOn: '2026-08-25',
  },
  {
    id: 'bom-weather', name: 'BOM Weather', monogram: 'BOM', colour: '#0072bc', icon: '/app-icons/bom-weather.jpg', iconSource: 'https://apps.apple.com/au/app/bom-weather/id1100096880', tier: 'essential', category: 'Weather',
    description: 'Australia’s official forecasts, radar, warnings and rain notifications.',
    why: 'Sydney weather can change quickly. This is the direct Bureau source rather than a forecast repackaged by another provider.',
    caveat: 'Location access is optional; you can save Sydney or a suburb manually.',
    cost: 'Free · no ads', platforms: ['iOS', 'Android', 'Web'], audiences: ['Everyone'], official: true,
    publisher: 'Bureau of Meteorology', location: 'Australia', url: 'https://www.bom.gov.au/bom-weather-app', reviewedOn: '2026-08-25',
  },
  {
    id: 'emergency-plus', name: 'Emergency Plus', monogram: 'E+', colour: '#ed1c24', icon: '/app-icons/emergency-plus.jpg', iconSource: 'https://apps.apple.com/au/app/emergency-plus/id691814685', tier: 'essential', category: 'Safety',
    description: 'Shows your location and helps you contact the correct Australian emergency number.',
    why: 'In an emergency, communicating an unfamiliar location is hard. The app surfaces coordinates and the right call option.',
    caveat: 'It does not replace Triple Zero. Call 000 immediately for a life-threatening emergency.',
    cost: 'Free', platforms: ['iOS', 'Android'], audiences: ['Everyone'], official: true,
    publisher: 'National Triple Zero Awareness Work Group', location: 'Australia', url: 'https://www.triplezero.gov.au/triple-zero/other-emergency-numbers', reviewedOn: '2026-08-25',
  },
  {
    id: 'hazards-near-me', name: 'Hazards Near Me NSW', monogram: 'HZ', colour: '#e85d24', icon: '/app-icons/hazards-near-me.jpg', iconSource: 'https://apps.apple.com/au/app/hazards-near-me-nsw/id370891827', tier: 'essential', category: 'Safety',
    description: 'Official alerts for bush fire, flood, tsunami and other hazards across NSW.',
    why: 'Set watch zones for home, work or family and receive location-relevant emergency warnings.',
    caveat: 'Keep emergency alerts enabled and use more than one information source during fast-changing events.',
    cost: 'Free', platforms: ['iOS', 'Android', 'Web'], audiences: ['Everyone', 'Family', 'Driver'], official: true,
    publisher: 'NSW Government', location: 'NSW', url: 'https://www.nsw.gov.au/emergency/hazards-near-me-app', reviewedOn: '2026-08-25',
  },
  {
    id: 'tripview', name: 'TripView', monogram: 'TV', colour: '#f5b335', icon: '/app-icons/tripview.jpg', iconSource: 'https://apps.apple.com/au/app/tripview/id294730339', tier: 'popular', category: 'Transport',
    description: 'Fast Sydney timetables, live departures, service alerts and saved trips.',
    why: 'Long-time commuters like its compact timetable view and quick access to repeat journeys.',
    caveat: 'The free version has limitations and the full version is paid. Transport data still originates from Transport for NSW.',
    cost: 'Free / paid', platforms: ['iOS', 'Android'], audiences: ['Student', 'Worker', 'Everyone'], official: false,
    publisher: 'TripView Pty Ltd', location: 'Sydney', url: 'https://transportnsw.info/plan/transport-apps', reviewedOn: '2026-08-25',
  },
  {
    id: 'anytrip', name: 'AnyTrip', monogram: 'AT', colour: '#2d86c9', icon: '/app-icons/anytrip.jpg', iconSource: 'https://apps.apple.com/au/app/anytrip/id1439236285', tier: 'hidden-gem', category: 'Transport',
    description: 'Live vehicle maps for trains, buses, ferries and light rail across NSW.',
    why: 'Excellent when you want to see where a bus or train actually is, not only its scheduled arrival time.',
    caveat: 'Live positions depend on available operator data and may disappear during disruptions.',
    cost: 'Free / optional paid', platforms: ['iOS', 'Android', 'Web'], audiences: ['Student', 'Worker', 'Everyone'], official: false,
    publisher: 'jxeeno', location: 'NSW', url: 'https://anytrip.com.au/', reviewedOn: '2026-08-25',
  },
  {
    id: 'realestate', name: 'realestate.com.au', monogram: 'REA', colour: '#e4002b', icon: '/app-icons/realestate.jpg', iconSource: 'https://apps.apple.com/au/app/realestate-com-au-property/id404667893', tier: 'popular', category: 'Housing',
    description: 'Large Australian property marketplace for rentals, share housing and sales.',
    why: 'Useful for understanding asking prices, commute trade-offs and the volume of available rentals by suburb.',
    caveat: 'A listing platform is not a tenancy authority. Verify agent identity and never transfer money before proper checks.',
    cost: 'Free', platforms: ['iOS', 'Android', 'Web'], audiences: ['Renter', 'Student', 'Worker', 'Family'], official: false,
    publisher: 'REA Group', location: 'Australia', url: 'https://www.realestate.com.au/rent/', reviewedOn: '2026-08-25',
  },
  {
    id: 'domain', name: 'Domain', monogram: 'D', colour: '#0d8c76', icon: '/app-icons/domain.jpg', iconSource: 'https://apps.apple.com/au/app/domain-real-estate-property/id319908646', tier: 'popular', category: 'Housing',
    description: 'Property search with suburb profiles, inspections and rental alerts.',
    why: 'A useful second marketplace because not every Sydney rental appears on every platform.',
    caveat: 'Compare listings and verify the agent independently. Treat unusually cheap offers as a warning sign.',
    cost: 'Free', platforms: ['iOS', 'Android', 'Web'], audiences: ['Renter', 'Student', 'Worker', 'Family'], official: false,
    publisher: 'Domain Group', location: 'Australia', url: 'https://www.domain.com.au/rent/', reviewedOn: '2026-08-25',
  },
  {
    id: 'rental-bonds-online', name: 'Rental Bonds Online', monogram: 'RBO', colour: '#5f6f52', tier: 'essential', category: 'Housing',
    description: 'The NSW Government service for lodging and managing rental bonds online.',
    why: 'It lets eligible tenants lodge a bond directly with NSW Fair Trading rather than handing bond money to an unknown party.',
    caveat: 'This is a web service, not a downloadable app. Confirm that invitations and links use an official NSW Government domain.',
    cost: 'Free service', platforms: ['Web'], audiences: ['Renter'], official: true,
    publisher: 'NSW Fair Trading', location: 'NSW', url: 'https://www.nsw.gov.au/housing-and-construction/renting-a-place-to-live/rental-bonds-online', reviewedOn: '2026-08-25',
  },
  {
    id: 'seek', name: 'SEEK', monogram: 'S', colour: '#e31b95', icon: '/app-icons/seek.jpg', iconSource: 'https://apps.apple.com/au/app/seek-jobs-search-employment/id520400855', tier: 'popular', category: 'Work',
    description: 'Australian job search, saved searches, salary information and application tracking.',
    why: 'One of the broadest starting points for professional and casual roles in Sydney.',
    caveat: 'A job listing does not guarantee that the role matches your visa conditions. Check VEVO and be alert to recruitment scams.',
    cost: 'Free', platforms: ['iOS', 'Android', 'Web'], audiences: ['Worker', 'Student', 'Working holiday'], official: false,
    publisher: 'SEEK', location: 'Australia', url: 'https://www.seek.com.au/', reviewedOn: '2026-08-25',
  },
  {
    id: 'fair-work-pact', name: 'Fair Work PACT', monogram: 'FW', colour: '#5b2c83', tier: 'essential', category: 'Work',
    description: 'Official pay, leave, notice and entitlement calculators for Australian workers.',
    why: 'Check an award rate or calculate entitlements before accepting that a quoted wage is correct.',
    caveat: 'This is a web toolkit, not personalised legal advice. Complex employment arrangements may need direct help.',
    cost: 'Free service', platforms: ['Web'], audiences: ['Worker', 'Student', 'Working holiday'], official: true,
    publisher: 'Fair Work Ombudsman', location: 'Australia', url: 'https://calculate.fairwork.gov.au/', reviewedOn: '2026-08-25',
  },
  {
    id: 'fuelcheck', name: 'FuelCheck', monogram: 'FC', colour: '#f7c500', icon: '/app-icons/fuelcheck.jpg', iconSource: 'https://apps.apple.com/au/app/nsw-fuelcheck/id1266569551', tier: 'hidden-gem', category: 'Money',
    description: 'Real-time fuel prices across every service station in NSW and the ACT.',
    why: 'Compare nearby prices, set alerts and avoid paying a large convenience premium when fuel cycles jump.',
    caveat: 'Always confirm the displayed price at the pump before filling.',
    cost: 'Free', platforms: ['iOS', 'Android', 'Web'], audiences: ['Driver', 'Working holiday', 'Family'], official: true,
    publisher: 'NSW Government', location: 'NSW', url: 'https://www.fairtrading.nsw.gov.au/help-centre/online-tools/fuelcheck', reviewedOn: '2026-08-25',
  },
  {
    id: 'live-traffic', name: 'Live Traffic NSW', monogram: 'LT', colour: '#e1251b', icon: '/app-icons/live-traffic.jpg', iconSource: 'https://apps.apple.com/au/app/live-traffic-nsw/id447303817', tier: 'hidden-gem', category: 'Transport',
    description: 'Road incidents, closures, cameras, events and alerts for saved trips.',
    why: 'More useful than a generic map when floods, major events or roadworks affect NSW roads.',
    caveat: 'Driving conditions can change faster than updates. Follow emergency directions and roadside signs.',
    cost: 'Free', platforms: ['iOS', 'Android', 'Web'], audiences: ['Driver', 'Working holiday', 'Family'], official: true,
    publisher: 'Transport for NSW', location: 'NSW', url: 'https://www.service.nsw.gov.au/transaction/live-traffic-nsw', reviewedOn: '2026-08-25',
  },
  {
    id: 'beachsafe', name: 'Beachsafe', monogram: 'BS', colour: '#f4b400', icon: '/app-icons/beachsafe.jpg', iconSource: 'https://apps.apple.com/au/app/beachsafe/id397699623', tier: 'hidden-gem', category: 'Safety',
    description: 'Patrol status, beach hazards, swell, weather and rip-current safety around Australia.',
    why: 'It helps you choose a patrolled beach and understand conditions before a Sydney beach day.',
    caveat: 'Conditions still change. Swim between the red and yellow flags and follow lifeguard instructions.',
    cost: 'Free', platforms: ['iOS', 'Android', 'Web'], audiences: ['Everyone', 'Student', 'Working holiday', 'Family'], official: true,
    publisher: 'Surf Life Saving Australia', location: 'Australia', url: 'https://beachsafe.org.au/', reviewedOn: '2026-08-25',
  },
  {
    id: 'toilet-map', name: 'National Public Toilet Map', monogram: 'WC', colour: '#1d6f8a', icon: '/app-icons/toilet-map.jpg', iconSource: 'https://apps.apple.com/au/app/national-public-toilet-map/id323279108', tier: 'hidden-gem', category: 'Local life',
    description: 'Find public toilets, opening hours and accessibility facilities across Australia.',
    why: 'Quietly invaluable for families, disability access, long journeys and unfamiliar parts of Sydney.',
    caveat: 'Facility status can change. Check opening hours and accessibility details before relying on a location.',
    cost: 'Free', platforms: ['iOS', 'Android', 'Web'], audiences: ['Everyone', 'Family'], official: true,
    publisher: 'Australian Government', location: 'Australia', url: 'https://toiletmap.gov.au/', reviewedOn: '2026-08-25',
  },
  {
    id: 'ask-izzy', name: 'Ask Izzy', monogram: 'AI', colour: '#eb5b45', tier: 'hidden-gem', category: 'Local life',
    description: 'Location-based directory for food, housing, health, counselling, legal and crisis support.',
    why: 'A compassionate, practical safety net when someone needs nearby support but does not know which service to contact.',
    caveat: 'This is a mobile-friendly website, not an emergency service. Call 000 when there is immediate danger.',
    cost: 'Free service', platforms: ['Web'], audiences: ['Everyone'], official: false,
    publisher: 'Infoxchange', location: 'Australia', url: 'https://askizzy.org.au/', reviewedOn: '2026-08-25',
  },
];

export const STARTER_PACK = ['service-nsw', 'mygov', 'opal-travel', 'bom-weather', 'emergency-plus', 'hazards-near-me'];

export const COLLECTIONS = [
  { id: 'first-week', eyebrow: 'Start here', title: 'The Sydney starter pack', description: 'Six trustworthy downloads and services for the first week.', appIds: STARTER_PACK, colour: '#153f34' },
  { id: 'getting-around', eyebrow: 'Daily movement', title: 'Get around without guessing', description: 'Official planning plus commuter favourites and road alerts.', appIds: ['opal-travel', 'tripview', 'anytrip', 'live-traffic'], colour: '#d76343' },
  { id: 'renting', eyebrow: 'Finding a home', title: 'Rent with your eyes open', description: 'Search broadly, then keep the official bond service close.', appIds: ['realestate', 'domain', 'rental-bonds-online'], colour: '#aabda7' },
  { id: 'hidden', eyebrow: 'Local knowledge', title: 'The surprisingly useful pack', description: 'Fuel, beaches, toilets and help nearby—the tools people discover late.', appIds: ['fuelcheck', 'beachsafe', 'toilet-map', 'ask-izzy'], colour: '#f2c94c' },
];
