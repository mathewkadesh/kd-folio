export interface ColorSwatch {
  name: string
  hex: string
}

export interface StackGroup {
  label: string
  items: string[]
}

export interface ProjectDetailData {
  slug: string
  bannerMediaId: string
  screenshotIds: string[]
  colorTheme: ColorSwatch[]
  stackGroups: StackGroup[]
  highlights: string[]
  role: string
  client: string
  duration: string
  metrics?: { label: string; value: string }[]
}

export const projectDetails: Record<string, ProjectDetailData> = {
  aptira: {
    slug: 'aptira',
    bannerMediaId: 'aptira-banner',
    screenshotIds: ['aptira-screen1', 'aptira-screen2', 'aptira-screen3', 'aptira-screen4'],
    colorTheme: [
      { name: 'Midnight', hex: '#0f172a' },
      { name: 'Cyan',     hex: '#06b6d4' },
      { name: 'Emerald',  hex: '#10b981' },
      { name: 'Surface',  hex: '#1e293b' },
      { name: 'Text',     hex: '#f8fafc' },
    ],
    stackGroups: [
      { label: 'Frontend',        items: ['React 18', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion'] },
      { label: 'Backend',         items: ['FastAPI', 'Python'] },
      { label: 'AI / ML',         items: ['Claude API', 'LangChain', 'Prompt Engineering'] },
      { label: 'Database',        items: ['Supabase', 'PostgreSQL'] },
      { label: 'Infrastructure',  items: ['Vercel', 'Fly.io', 'Docker', 'Stripe'] },
    ],
    highlights: [
      'Deterministic 5-pillar scoring model — same inputs always produce the same output, fully auditable, scored 0–850',
      'Claude API integration for real-time market signal extraction from live job descriptions',
      'Role-specific gap analysis with a ranked "Top gaps to close" list and a "Next best actions" checklist',
      'Shareable verified candidate snapshot URL for employer review',
      'Dedicated employer portal — pre-verified profiles, no CV interpretation required',
      'Three-tier Stripe subscription model (FREE / PRO £11.99/mo / Enterprise), GDPR-compliant architecture',
    ],
    role: 'Full-Stack Engineer & AI Architect',
    client: 'Personal Product',
    duration: '4 months',
    metrics: [
      { label: 'Beta Users',       value: '11' },
      { label: 'Scoring Pillars',  value: '5' },
      { label: 'Index Range',      value: '0–850' },
      { label: 'Architecture',     value: 'GDPR' },
    ],
  },

  minimii: {
    slug: 'minimii',
    bannerMediaId: 'minimii-poster',
    screenshotIds: ['minimii-example'],
    colorTheme: [
      { name: 'Sky', hex: '#eff8ff' },
      { name: 'Ink', hex: '#20324d' },
      { name: 'Coral', hex: '#ff806b' },
      { name: 'Blue', hex: '#387fe8' },
    ],
    stackGroups: [
      { label: 'Frontend', items: ['React', 'Vite', 'Responsive CSS'] },
      { label: 'Experience', items: ['Photo upload', 'Character preview', 'Gift concept'] },
    ],
    highlights: [
      'A responsive, product-led website showcasing personalised character previews.',
      'Photo-upload and individual or pet character journeys.',
      'Gift concepts and planned figurine size guidance.',
      'Digital previews are available to explore; physical printing and checkout are future work.',
    ],
    role: 'Product Developer',
    client: 'Personal Product',
    duration: 'Ongoing',
  },

  pourwell: {
    slug: 'pourwell',
    bannerMediaId: 'pourwell-banner',
    screenshotIds: ['pourwell-screen1', 'pourwell-screen2', 'pourwell-screen3', 'pourwell-screen4'],
    colorTheme: [
      { name: 'Bar',    hex: '#1a100c' },
      { name: 'Orange', hex: '#ff7a33' },
      { name: 'White',  hex: '#ffffff' },
    ],
    stackGroups: [
      { label: 'Frontend', items: ['JavaScript', 'HTML', 'CSS'] },
      { label: 'Data',     items: ['Recipe parser', 'Calorie and allergen lookup', 'Local Storage progress'] },
      { label: 'Testing',  items: ['Playwright'] },
    ],
    highlights: [
      '135 drinks in eight courses, including 13 kinds of chai, each with its own photo.',
      'Calories, allergens and alcohol units worked out from the measured ingredients, and updated when the milk is swapped.',
      'Guided making mode with one step per screen and built-in timers.',
      'Nine short lessons and photo quizzes, with progress saved on the device.',
      'Filters for no alcohol, no dairy, under 150 kcal, country and drink type.',
    ],
    metrics: [
      { label: 'Drinks',  value: '135' },
      { label: 'Places',  value: '33' },
      { label: 'Courses', value: '8' },
      { label: 'Lessons', value: '9' },
    ],
    role: 'Product Developer',
    client: 'Personal Product',
    duration: 'Ongoing',
  },

  tussock: {
    slug: 'tussock',
    bannerMediaId: 'tussock-banner',
    screenshotIds: ['tussock-screen1', 'tussock-screen2', 'tussock-screen3', 'tussock-screen4'],
    colorTheme: [
      { name: 'Aubergine', hex: '#3a1232' },
      { name: 'Berry',     hex: '#97174f' },
      { name: 'Mist',      hex: '#e6ebee' },
      { name: 'Gold',      hex: '#f2c230' },
    ],
    stackGroups: [
      { label: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand'] },
      { label: '3D & Motion', items: ['Three.js', 'Motion'] },
      { label: 'Payments', items: ['Stripe (test mode)'] },
    ],
    highlights: [
      'Room finder for five UK house types, with width and length in centimetres or feet.',
      'Interactive 3D room with labelled measurements, wall and floor colours, and a to-scale floor plan.',
      'Filters for room size, colour, shape, rug size, price and pile, plus search and sorting.',
      'Basket and stepped checkout with prices checked on the server, tested without real payments.',
      'A concept in development: sample designs and prices, with no orders being taken.',
    ],
    role: 'Product Developer',
    client: 'Personal Product',
    duration: 'Ongoing',
  },

  'halden-yard': {
    slug: 'halden-yard',
    bannerMediaId: 'halden-yard-banner',
    screenshotIds: ['halden-yard-poster', 'halden-yard-interior'],
    colorTheme: [
      { name: 'Paper', hex: '#faf9f5' },
      { name: 'Ink', hex: '#142f2e' },
      { name: 'Brick', hex: '#9b4326' },
      { name: 'Water', hex: '#236b65' },
    ],
    stackGroups: [
      { label: 'Frontend', items: ['React', 'Vite'] },
      { label: '3D & Maps', items: ['Three.js', 'React Three Fiber', 'Leaflet'] },
      { label: 'Deploy', items: ['GitHub Pages'] },
    ],
    highlights: [
      'Interactive floor and apartment selection with sample availability and pricing.',
      'Property details, layouts and an interactive 3D interior experience.',
      'Demo quote and reservation workflow with browser-local state.',
      'A fictional development built to demonstrate the buyer journey, not a live property-sales service.',
    ],
    role: 'Product Developer',
    client: 'Personal Demonstrator',
    duration: 'Ongoing',
  },

  pitchghost: {
    slug: 'pitchghost',
    bannerMediaId: 'pitchghost-poster',
    screenshotIds: ['pitchghost-poster'],
    colorTheme: [
      { name: 'Charcoal',  hex: '#0b0a08' },
      { name: 'Amber',     hex: '#c9a227' },
      { name: 'Gold',      hex: '#e8c84a' },
      { name: 'Surface',   hex: '#1a1714' },
      { name: 'Cream',     hex: '#f5e6a3' },
    ],
    stackGroups: [
      { label: 'Frontend',  items: ['React', 'Vite', 'TypeScript', 'Tailwind CSS'] },
      { label: 'AI',        items: ['Claude API'] },
      { label: 'Fonts',     items: ['Spectral', 'Inter', 'JetBrains Mono'] },
      { label: 'Deploy',    items: ['GitHub Pages'] },
    ],
    highlights: [
      'Generates structured VC firm dossiers: thesis, dealbreakers, and what they reward',
      'Pitch Confidence Index scoring Thesis Alignment, Stage Fit, Sector Match, Partner Focus, Check Size',
      'Tracks 72 firms across 14 sectors and 4 regions with a live leaderboard',
      'AI-generated follow-up email personalised to the firm and partner',
      'Light/dark theme with system preference detection and localStorage persistence',
    ],
    role: 'Full-Stack Engineer',
    client: 'Personal Product',
    duration: '2 weeks',
  },

  'flood-monitoring': {
    slug: 'flood-monitoring',
    bannerMediaId: 'flood-banner',
    screenshotIds: ['flood-screen1'],
    colorTheme: [
      { name: 'Deep Navy',  hex: '#0c1a2e' },
      { name: 'Sky Blue',   hex: '#0284c7' },
      { name: 'Alert Blue', hex: '#1d4ed8' },
      { name: 'Surface',    hex: '#0f2744' },
      { name: 'Ice Text',   hex: '#e0f2fe' },
    ],
    stackGroups: [
      { label: 'Frontend',    items: ['React 18', 'TypeScript', 'Leaflet', 'D3.js'] },
      { label: 'Backend',     items: ['Node.js'] },
      { label: 'APIs',        items: ['Environment Agency Flood Monitoring API'] },
      { label: 'Deployment',  items: ['GitHub Pages', 'Service Workers (offline cache)'] },
    ],
    highlights: [
      '200+ Environment Agency sensor feeds aggregated and normalised every 15 minutes',
      'Interactive Leaflet map with GeoJSON risk overlays colour-coded by severity level',
      'D3.js sparklines showing historical sensor trends per catchment area',
      'Mobile-first, tablet-optimised layout for field use on-site',
      'Offline-capable via service workers — last known state available without signal',
    ],
    role: 'Front-End Engineer (Contract)',
    client: 'AECOM',
    duration: '3 months',
    metrics: [
      { label: 'Sensor Feeds',        value: '200+' },
      { label: 'Map Refresh',         value: 'Every 15min' },
      { label: 'Decision Time Cut',   value: '~40%' },
      { label: 'Field Teams',         value: '12' },
    ],
  },

  faithconnect: {
    slug: 'faithconnect',
    bannerMediaId: 'faithconnect-banner',
    screenshotIds: ['faithconnect-screen1', 'faithconnect-screen2'],
    colorTheme: [
      { name: 'Night Ink',  hex: '#1e1b4b' },
      { name: 'Gold',       hex: '#d97706' },
      { name: 'Violet',     hex: '#7c3aed' },
      { name: 'Warm Dark',  hex: '#2e2752' },
      { name: 'Cream',      hex: '#fffbeb' },
    ],
    stackGroups: [
      { label: 'Frontend',   items: ['React', 'TypeScript', 'Tailwind CSS'] },
      { label: 'Backend',    items: ['Node.js', 'Supabase'] },
      { label: 'Payments',   items: ['Stripe'] },
      { label: 'Deployment', items: ['GitHub Pages'] },
    ],
    highlights: [
      'Full e-commerce shop with customisable Bible story gift box builder',
      'Community story-sharing section for family testimonials',
      'Stripe-powered checkout with subscription and one-time purchase flows',
      'Newsletter integration and automated email flows for new orders',
      'Testimonials and social proof sections with animated transitions',
    ],
    role: 'Full-Stack Engineer',
    client: 'Faith Heroes',
    duration: '10 days',
  },

  lumino: {
    slug: 'lumino',
    bannerMediaId: 'lumino-banner',
    screenshotIds: ['lumino-poster', 'lumino-screen1'],
    colorTheme: [
      { name: 'Cream',   hex: '#faf6ee' },
      { name: 'Ember',   hex: '#f97316' },
      { name: 'Apricot', hex: '#fdba94' },
      { name: 'Ink',     hex: '#1c1917' },
      { name: 'Stone',   hex: '#78716c' },
    ],
    stackGroups: [
      { label: 'Frontend',  items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'] },
      { label: 'Data Viz',  items: ['Recharts'] },
      { label: 'Deployment', items: ['GitHub Pages'] },
    ],
    highlights: [
      'Editorial, magazine-style landing page with serif/sans pairing and warm cream palette',
      'Interactive savings calculator (Recharts) comparing LED display costs vs. printed menus',
      'Tiered pricing section — Starter / Growth / Premium — with a highlighted "most popular" plan',
      'Animated promo ticker for seasonal offers and limited install slots',
      'Local SEO baked in — LocalBusiness JSON-LD schema for Bristol-area search visibility',
    ],
    role: 'Full-Stack Engineer',
    client: 'Lumino (Bristol)',
    duration: '2 weeks',
  },

  'pappu-dosa': {
    slug: 'pappu-dosa',
    bannerMediaId: 'pappu-dosa-banner',
    screenshotIds: ['pappu-dosa-poster', 'pappu-dosa-screen1', 'pappu-dosa-screen2', 'pappu-dosa-screen3'],
    colorTheme: [
      { name: 'Cream',   hex: '#fdf2dc' },
      { name: 'Pink',    hex: '#e97d99' },
      { name: 'Navy',    hex: '#1c2b4a' },
      { name: 'Teal',    hex: '#1d9a8e' },
      { name: 'Amber',   hex: '#f5a623' },
    ],
    stackGroups: [
      { label: 'Frontend',   items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'] },
      { label: 'Deployment', items: ['GitHub Pages'] },
    ],
    highlights: [
      'Editorial, scroll-driven "Watch your dosa come to life" storytelling section built on the tawa cooking process',
      'Full menu grid with pricing, dietary tags and bestseller/popular badges',
      'Dual-location finder for Easton and Patchway with directions and per-site online ordering links',
      '"Our Story" section tracing the brand from food-truck origins to two Bristol restaurants',
      'Franchise and catering pathways for future expansion, including an announced Cardiff chapter',
    ],
    role: 'Full-Stack Engineer',
    client: 'Pappu (Bristol)',
    duration: '2 weeks',
  },

  'aos-signals': {
    slug: 'aos-signals',
    bannerMediaId: 'aos-signals-banner',
    screenshotIds: ['aos-signals-poster', 'aos-signals-screen1', 'aos-signals-screen2', 'aos-signals-screen3'],
    colorTheme: [
      { name: 'Ink',      hex: '#0a1512' },
      { name: 'Mint',     hex: '#5eead4' },
      { name: 'Deep Teal', hex: '#134e4a' },
      { name: 'Surface',  hex: '#e8ecec' },
      { name: 'Charcoal', hex: '#111827' },
    ],
    stackGroups: [
      { label: 'Frontend',   items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'] },
      { label: 'Deployment', items: ['GitHub Pages'] },
    ],
    highlights: [
      'Founder-led hero with a clear "learn before you act" positioning and built-in risk disclosures',
      'Three-step learning journey — learn the strategy, see expert execution, develop with the community',
      'Tiered membership plans (Monthly / Six-month / Annual) plus an optional AOS Robot technology add-on',
      'Dedicated Market Insights and Community sections with founder video and live-session previews',
      'Compliance-conscious copy throughout — educational framing, no guaranteed-returns language',
    ],
    role: 'Full-Stack Engineer',
    client: 'AO Signals',
    duration: '2 weeks',
  },

  'zion-church': {
    slug: 'zion-church',
    bannerMediaId: 'zion-church-banner',
    screenshotIds: ['zion-church-poster', 'zion-church-screen1', 'zion-church-screen2', 'zion-church-screen3'],
    colorTheme: [
      { name: 'Navy',    hex: '#0f1f3d' },
      { name: 'Gold',    hex: '#c9972e' },
      { name: 'Cream',   hex: '#f4ecd8' },
      { name: 'Maroon',  hex: '#5b1a1a' },
      { name: 'Ivory',   hex: '#fffbf2' },
    ],
    stackGroups: [
      { label: 'Frontend',   items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'] },
      { label: 'Deployment', items: ['Custom domain (zionchurch.uk)'] },
    ],
    highlights: [
      'Welcoming hero with live Sunday worship time/location and a one-tap prayer request CTA',
      '"From Vellore to Chennai to the UK" story section tracing 45+ years of ministry history',
      'Ministries grid — Worship, Youth, Children, Outreach, House Visit Prayer, Online Prayer',
      'Photo-led "Faith lived together" gallery section plus dedicated Events, Sermons and Testimonials pages',
      'Bilingual English/Tamil language toggle in the header for the congregation\'s two main languages',
    ],
    role: 'Full-Stack Engineer',
    client: 'Zion Revival Church (Bristol)',
    duration: '2 weeks',
  },

  'note-translator': {
    slug: 'note-translator',
    bannerMediaId: 'note-translator-banner',
    screenshotIds: ['note-translator-screen1', 'note-translator-screen2', 'note-translator-screen3', 'note-translator-screen4'],
    colorTheme: [
      { name: 'Deep Teal', hex: '#091e22' },
      { name: 'Teal',      hex: '#2dd4bf' },
      { name: 'Cyan',      hex: '#22d3ee' },
      { name: 'Surface',   hex: '#0d2b30' },
      { name: 'Ice',       hex: '#ecfeff' },
    ],
    stackGroups: [
      { label: 'Mobile', items: ['Flutter', 'Dart'] },
      { label: 'APIs',   items: ['Translation API'] },
    ],
    highlights: [
      'Custom phrasebook — save everyday phrases for quick reuse while travelling or learning a language',
      'Bulk "Translate All" action runs every saved phrase through the translation API in one tap',
      'Language Subscription screen lets users choose which of 50+ languages stay active',
      'Add / Display / Edit Phrases flows built around a simple, single-purpose navigation menu',
      'Early Flutter project — first hands-on experience with stateful widgets and navigation',
    ],
    role: 'Mobile Developer (Personal Project)',
    client: 'Personal Project',
    duration: '2 weeks',
  },

  'employee-registration': {
    slug: 'employee-registration',
    bannerMediaId: 'employee-registration-banner',
    screenshotIds: ['employee-registration-screen1', 'employee-registration-screen2', 'employee-registration-screen3', 'employee-registration-screen4'],
    colorTheme: [
      { name: 'Midnight', hex: '#0a111e' },
      { name: 'Blue',     hex: '#3b82f6' },
      { name: 'Sky',      hex: '#60a5fa' },
      { name: 'Surface',  hex: '#0f1830' },
      { name: 'Frost',    hex: '#eff6ff' },
    ],
    stackGroups: [
      { label: 'Mobile',  items: ['Flutter', 'Dart'] },
      { label: 'Storage', items: ['SQLite'] },
    ],
    highlights: [
      'Full CRUD flow — add, edit, search and remove employee records',
      'New Employee form captures ID, name, contact details and employment type',
      'Permanent / Temporary radio toggle for tracking employment status',
      'Confirm-before-delete dialog to prevent accidental data loss',
      'Searchable employee list with quick edit/delete actions per row',
    ],
    role: 'Mobile Developer (Personal Project)',
    client: 'Personal Project',
    duration: '2 weeks',
  },

  'doctor-appointment': {
    slug: 'doctor-appointment',
    bannerMediaId: 'doctor-appointment-banner',
    screenshotIds: ['doctor-appointment-screen1', 'doctor-appointment-screen5', 'doctor-appointment-screen6', 'doctor-appointment-screen2', 'doctor-appointment-screen3', 'doctor-appointment-screen4'],
    colorTheme: [
      { name: 'Deep Green', hex: '#081b18' },
      { name: 'Emerald',    hex: '#34d399' },
      { name: 'Sky',        hex: '#38bdf8' },
      { name: 'Surface',    hex: '#0a2622' },
      { name: 'Mint',       hex: '#ecfdf5' },
    ],
    stackGroups: [
      { label: 'Mobile', items: ['Flutter', 'Dart'] },
      { label: 'APIs',   items: ['Google Maps API'] },
    ],
    highlights: [
      'Illustrated Welcome screen with Login/Signup entry points',
      'Google Maps integration for locating nearby clinics',
      'Date and time picker for scheduling appointments',
      'Appointments list tracks booking status (e.g. Pending) at a glance',
      'End-to-end booking flow from clinic discovery to confirmed appointment',
    ],
    role: 'Mobile Developer (Personal Project)',
    client: 'Personal Project',
    duration: '3 weeks',
  },

  'firestore-maps-toolkit': {
    slug: 'firestore-maps-toolkit',
    bannerMediaId: 'firestore-maps-toolkit-banner',
    screenshotIds: ['firestore-maps-toolkit-screen1', 'firestore-maps-toolkit-screen2', 'firestore-maps-toolkit-screen3', 'firestore-maps-toolkit-screen4'],
    colorTheme: [
      { name: 'Dark Brown', hex: '#1c130c' },
      { name: 'Amber',      hex: '#f59e0b' },
      { name: 'Orange',     hex: '#fb923c' },
      { name: 'Surface',    hex: '#261907' },
      { name: 'Cream',      hex: '#fffbeb' },
    ],
    stackGroups: [
      { label: 'Mobile',  items: ['Flutter', 'Dart'] },
      { label: 'Backend', items: ['Firebase', 'Cloud Firestore'] },
      { label: 'APIs',    items: ['Google Maps API'] },
    ],
    highlights: [
      'Form writes directly to Cloud Firestore and reads back saved records in real time',
      '"All Data" view lists every document synced from Firestore',
      'Google Maps integration plotting nearby points of interest (hospitals in Colombo)',
      'Early experiments combining Firebase backend services with Flutter UI',
      'Foundational groundwork that informed later location- and data-driven apps',
    ],
    role: 'Mobile Developer (Personal Project)',
    client: 'Personal Project',
    duration: '1 week',
  },
}
