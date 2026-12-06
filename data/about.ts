export interface AboutStat
{
  value: string
  label: string
}

export interface ActivityArea
{
  title: string
  desc: string
  icon: string
  color: string
  span: 'wide' | 'narrow' | 'full'
}

export interface LeadershipSummary
{
  role: string
  name: string
  dept: string
}

export const aboutStats: AboutStat[] =
[
  { value: '50+', label: 'Events Organized' },
  { value: '200+', label: 'Active Members' },
  { value: '5+', label: 'Years Active' },
  { value: '15+', label: 'Workshops & Seminars' },
]

export const aboutActivities: ActivityArea[] =
[
  {
    title: 'Technical & Scientific Events',
    desc: 'Workshops, seminars, and technical competitions that push the boundaries of practical knowledge. From coding sprints to robotics battles, members gain hands-on expertise in cutting-edge fields.',
    icon: '\u2699',
    color: '#5eead4',
    span: 'wide',
  },
  {
    title: 'Astronomy & Exploration',
    desc: 'Stargazing nights, planetarium excursions, and deep dives into space science. Track constellations, chase meteor showers, and explore the cosmos through professional telescopes.',
    icon: '\u2606',
    color: '#a78bfa',
    span: 'narrow',
  },
  {
    title: 'Innovation Platforms',
    desc: 'Ideation forums, research presentations, and innovation challenges for budding scientists. Pitch your ideas, collaborate on projects, and turn concepts into real-world impact.',
    icon: '\u2728',
    color: '#f472b6',
    span: 'narrow',
  },
  {
    title: 'Campus Engagement',
    desc: 'Interactive events, science festivals, and outreach programs that bring science to campus life. Quiz competitions, model exhibitions, and demo fairs that spark curiosity across disciplines.',
    icon: '\u2637',
    color: '#fb923c',
    span: 'wide',
  },
  {
    title: 'Social Outreach',
    desc: 'Community service initiatives and educational programs making science accessible to all. School visits, science fairs in underserved communities, and public awareness campaigns.',
    icon: '\u2617',
    color: '#2dd4bf',
    span: 'narrow',
  },
  {
    title: 'Guest Lectures & Seminars',
    desc: 'Regular talks from researchers, industry professionals, and academicians. Gain insights into cutting-edge developments in astrophysics, quantum technology, AI, and space exploration.',
    icon: '\u25C7',
    color: '#38bdf8',
    span: 'wide',
  },
  {
    title: 'Research & Publication',
    desc: 'Undergraduate research opportunities, paper writing mentorship, and symposium presentations. Work alongside faculty on projects spanning astronomy, condensed matter physics, and computational science.',
    icon: '\u2727',
    color: '#c084fc',
    span: 'full',
  },
]

export const aboutLeadership: LeadershipSummary[] =
[
  { role: 'Faculty Advisor', name: 'Dr. Rashi Nathawat', dept: 'Department of Physics' },
  { role: 'President', name: 'Saksham Agrawal', dept: 'B.Tech CSE' },
  { role: 'Vice President', name: 'Aniqa Aziz', dept: 'B.Tech CSE (Cyber Security)' },
  { role: 'General Secretary', name: 'Ojasvi Gautam', dept: 'B.Tech CSE (Internet of Things)' },
]
