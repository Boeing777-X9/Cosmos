export type EventTag = 'STARGAZING' | 'COMPETITION' | 'SCREENING' | 'KEYNOTE'

export interface EventItem
{
  title: string
  subtitle: string
  date: string
  time: string
  venue: string
  poster: string
  desc: string
  tag: EventTag
}

export const FILTER_TAGS = ['ALL', 'STARGAZING', 'COMPETITION', 'SCREENING', 'KEYNOTE'] as const

export const TAG_ICONS: Record<EventTag, string> =
{
  STARGAZING: '✨',
  COMPETITION: '🏆',
  SCREENING: '🎬',
  KEYNOTE: '🎤',
}

export const allPastEvents: EventItem[] =
[
  {
    title: 'Project Hail Mary',
    subtitle: 'Interstellar Movie Screening',
    date: '18 August 2026',
    time: '6:30 PM Onwards',
    venue: 'Manipal University Jaipur',
    poster: '/events/project-hail-mary.jpeg',
    desc: 'Grand finale film screening of Project Hail Mary, concluding COSMOS Week with popcorn and sci-fi cinema under the stars.',
    tag: 'SCREENING',
  },
  {
    title: 'Lunar Lies',
    subtitle: 'Debate Unfiltered',
    date: '17 August 2026',
    time: '6:30 PM – 10:00 PM',
    venue: 'MUJ Classroom',
    poster: '/events/lunar-lies.jpeg',
    desc: 'Intense debate competition debunking cosmic conspiracy theories and testing scientific logic against reality.',
    tag: 'COMPETITION',
  },
  {
    title: 'Habitat 2050',
    subtitle: 'Healthcare Ideathon',
    date: '16 August 2026',
    time: '10:00 AM Onwards',
    venue: 'MUJ Classroom',
    poster: '/events/habitat-2050.jpeg',
    desc: 'Ideathon tackling medical breakthroughs and logistical healthcare frontiers for deep-space missions.',
    tag: 'COMPETITION',
  },
  {
    title: 'Whispers of the Universe 3.0',
    subtitle: 'A Night of Stars & Wonder',
    date: '14 August 2026',
    time: '6:00 PM – 11:00 PM',
    venue: 'Old Amphitheater',
    poster: '/events/whispers-of-the-universe.jpeg',
    desc: 'Stargazing telescopes, constellation setups, and astronomy mini-games under the clear night sky.',
    tag: 'STARGAZING',
  },
  {
    title: 'Wear the Universe',
    subtitle: 'Merch Design Challenge',
    date: '13 August 2026',
    time: '6:20 PM Onwards',
    venue: 'Classroom, MUJ',
    poster: '/events/wear-the-universe.jpeg',
    desc: 'Creative merchandise design challenge bringing cosmic artwork into wearable apparel.',
    tag: 'COMPETITION',
  },
  {
    title: 'Cosmic Capture',
    subtitle: 'Through the Lens of the Universe',
    date: '12 August 2026',
    time: '5:30 PM Onwards',
    venue: 'Old Amphitheatre',
    poster: '/events/cosmic-capture.jpeg',
    desc: 'Astrophotography and light painting workshop capturing long-exposure star trails and night sky scenes.',
    tag: 'STARGAZING',
  },
  {
    title: 'Physics Unplugged',
    subtitle: 'Featuring Prof. H. C. Verma',
    date: '12 March 2026',
    time: '10:00 AM Onwards',
    venue: 'Smt. Vasantipai Auditorium',
    poster: '/events/physics-unplugged.jpeg',
    desc: 'Keynote address, live experiments, and interactive Q&A session with Padma Shri Prof. H. C. Verma.',
    tag: 'KEYNOTE',
  },
  {
    title: 'Whispers of the Universe 2.0',
    subtitle: 'Stargazing & Cosmic Vibes',
    date: '01 February 2026',
    time: '6:00 PM – 11:00 PM',
    venue: 'Old Amphitheater',
    poster: '/events/whispers-of-the-universe-2.jpeg',
    desc: 'Hands-on telescope observations, gaming stalls, interactive setups, and acoustic jamming.',
    tag: 'STARGAZING',
  },
  {
    title: 'TIMELAPSE',
    subtitle: 'A Reverse-Engineering EraThon',
    date: '31 January 2026',
    time: '10:00 AM – 3:00 PM',
    venue: 'Old Mess, MUJ',
    poster: '/events/timelapse.jpg',
    desc: 'Reverse-engineering EraThon exploring past, present, and future technology timelines with cash prizes up to ₹5,000.',
    tag: 'COMPETITION',
  },
  {
    title: 'SINGULARITY',
    subtitle: 'Where space bends & time breaks',
    date: '15 January 2026',
    time: '6:30 PM Onwards',
    venue: 'Online (Webinar)',
    poster: '/events/singularity.jpg',
    desc: 'Astrophysics session led by researcher Shagun Thakur exploring black holes, time dilation, and space reality followed by interactive Q&A.',
    tag: 'KEYNOTE',
  },
  {
    title: "Tesla's Lost Inventions",
    subtitle: 'The Campus Treasure Hunt',
    date: '11 October 2025',
    time: '11:00 AM – 5:00 PM',
    venue: 'Old Mess, MUJ Campus',
    poster: '/events/teslas-lost-inventions.jpeg',
    desc: 'Solve electromagnetic riddles and uncover Nikola Tesla’s forgotten masterworks across campus.',
    tag: 'COMPETITION',
  },
  {
    title: 'Nebula Nexus',
    subtitle: 'Code The Cosmos Hackathon',
    date: '20 July 2025',
    time: 'Full Day Event',
    venue: 'Online (Unstop)',
    poster: '/events/nebula-nexus.jpeg',
    desc: 'Pan-India frontend web hackathon designing interstellar user interfaces and space apps.',
    tag: 'COMPETITION',
  },
  {
    title: 'Innovaite',
    subtitle: 'Fueling Tomorrow with Smart Ideas',
    date: '18–19 April 2025',
    time: 'Online / Presentation',
    venue: 'MUJ Campus & Virtual',
    poster: '/events/innovaite.jpeg',
    desc: 'National presentation and pitching ideathon driving sustainable innovations and artificial intelligence.',
    tag: 'COMPETITION',
  },
  {
    title: 'Nebula Nights',
    subtitle: 'Cosmos x Randomize (Fest 2.0)',
    date: '05 April 2025',
    time: '6:30 PM Onwards',
    venue: 'Old Amphitheatre',
    poster: '/events/nebula-nights.jpeg',
    desc: 'An open-air evening blending gaming setups, interactive science stalls, telescope viewings, and acoustic music.',
    tag: 'STARGAZING',
  },
  {
    title: 'CosmoZone Hackathon',
    subtitle: 'Cosmos x Ozone Space (Oneiros)',
    date: '21–22 February 2025',
    time: 'Starts 10:00 AM',
    venue: 'Vasanti Pai Audi',
    poster: '/events/cosmozone-hackathon.jpeg',
    desc: 'Interstellar tech hackathon with a ₹1 Lakh prize pool and exclusive internship offers.',
    tag: 'COMPETITION',
  },
  {
    title: 'Celestial Serenade',
    subtitle: 'Under The Moonlit Sky',
    date: '20 February 2025',
    time: '6:00 PM – 10:00 PM',
    venue: 'Old Amphitheater',
    poster: '/events/celestial-serenade.jpeg',
    desc: 'A fusion of astrophysics discussions and live sky observing with the Department of Physics.',
    tag: 'STARGAZING',
  },
  {
    title: 'Grah Sanrekhan',
    subtitle: 'Planetary Alignment Night',
    date: '25 January 2025',
    time: '6:00 PM – 10:00 PM',
    venue: 'Old Amphitheatre',
    poster: '/events/grah-sanrekhan.jpeg',
    desc: 'Planetary observation session organized on the eve of Republic Day with the Department of Physics.',
    tag: 'STARGAZING',
  },
  {
    title: 'Quigencia 8.0',
    subtitle: 'The Nuclear Fallout Hunt',
    date: '30 November 2024',
    time: '10:00 AM',
    venue: 'Old Mess',
    poster: '/events/quigencia-8.jpeg',
    desc: 'Post-apocalyptic fallout treasure hunt across campus with a ₹10,000 prize pool.',
    tag: 'COMPETITION',
  },
]
