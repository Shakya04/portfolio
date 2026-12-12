import dzangoLogo from '../assets/logos/dzango.jpeg'
import starterNepalLogo from '../assets/logos/starter-nepal.jpeg'
import hospitalShot from '../assets/projects/hospital.webp'
import restaurantShot from '../assets/projects/restaurant.webp'
import trailofdaysShot from '../assets/projects/trailofdays.webp'
import wineDeciderShot from '../assets/projects/winedecider.webp'

export interface Link {
  label: string
  href: string
}

export interface Project {
  name: string
  summary: string
  details?: string[]
  context?: string
  stack?: string[]
  /** Imported image URL shown on the project tile in place of the solid colour */
  screenshot?: string
  /** Optional external link for the project tile, opened in a new tab */
  url?: string
}

export interface TimelineEntry {
  start: string
  end: string
  title: string
  org: string
  place: string
  note?: string
  /** Imported image URL shown on the employment tile in place of the solid colour */
  logo?: string
  /** Organisation website; the tile's logo and title link to it */
  url?: string
  kind: 'work' | 'study'
}

export interface Profile {
  name: string
  role: string
  location: string
  current: string
  email: string
  links: Link[]
  /** Personal accounts, shown in About me and the Get in touch footer, not the menu */
  socials: Link[]
  professionalProjects: Project[]
  academicProjects: Project[]
  timeline: TimelineEntry[]
  skills: { group: string; items: string[] }[]
}

export const profile: Profile = {
  name: 'Gaurav Shakya',
  role: 'Full stack developer',
  location: 'Kathmandu',
  current: 'software developer at Dzango Technologies',
  email: 'gaurav404@proton.me',
  links: [
    { label: 'GitHub', href: 'https://github.com/Shakya04' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/gaurv04' },
  ],
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/oi.gaurav/' },
    { label: 'Instagram', href: 'https://www.instagram.com/gaurv04__/' },
  ],
  professionalProjects: [
    {
      name: 'Restaurant management system',
      screenshot: restaurantShot,
      url: 'https://rmsdemo.starternepal.com/#/',
      summary:
        'A web system that runs a restaurant end to end, from taking an order to closing the bill.',
      details: [
        'Order management, inventory tracking, staff management, billing and payments.',
        'Built with a team of developers and stakeholders to ship on time and meet Inland Revenue Department (IRD) billing rules.',
      ],
      stack: ['Vue.js', 'Dzango'],
    },
    {
      name: 'Hospital management system',
      screenshot: hospitalShot,
      url: 'https://hmsdemo.starternepal.com/#/',
      summary:
        'Patient records, staff, lab tests and billing in one place, with the reports a hospital needs to run.',
      details: [
        'Patient record management and staff management.',
        'Lab test records, billing and payment processing, and report generation.',
      ],
      stack: ['Vue.js', 'Dzango'],
    },
    {
      name: 'Trailofdays',
      screenshot: trailofdaysShot,
      url: 'https://app.trailofdays.com',
      summary:
        'A travel management app for tracking journeys, keeping travel documents linked to each trip, and setting the travel rules that apply.',
      details: ['Travel history and stay rules monitored from an interactive dashboard.'],
      stack: ['Vue.js', 'Laravel'],
    },
    {
      name: 'WineDecider',
      screenshot: wineDeciderShot,
      url: 'https://winedecider.com',
      summary:
        'A wine discovery platform for finding and comparing wines, keeping track of a cellar, and getting alerts on favourite wines and offers.',
      stack: ['Livewire', 'Laravel'],
    },
  ],
  academicProjects: [
    {
      name: 'Movie reviews with sentiment analysis',
      summary: 'A movie review site that reads the mood of each review with machine learning.',
      context: 'Seventh semester group project',
      stack: ['Python', 'Django'],
    },
    {
      name: 'Class.io',
      summary: 'A hybrid learning platform for classes that meet both online and in person.',
      context: 'Eighth semester group project',
      stack: ['Python'],
    },
    {
      name: 'Notepad clone',
      summary: 'A desktop text editor modelled on Windows Notepad.',
      context: 'Third semester group project',
      stack: ['Java'],
    },
  ],
  timeline: [
    {
      start: '2023',
      end: 'Now',
      title: 'Software developer, Vue.js and Laravel',
      org: 'Dzango Technologies',
      logo: dzangoLogo,
      url: 'https://dzango.com/',
      place: 'Sanepa, Lalitpur',
      kind: 'work',
    },
    {
      start: '2022',
      end: '2023',
      title: 'Junior frontend developer, Vue.js',
      org: 'Starter Nepal Pvt. Ltd.',
      logo: starterNepalLogo,
      url: 'https://starternepal.com/#/',
      place: 'Teku, Kathmandu',
      kind: 'work',
    },
    {
      start: '2017',
      end: '2022',
      title: 'BSc in Computer Science and Information Technology',
      org: 'National College of Computer Studies',
      place: 'Paknajol',
      note: 'First division',
      kind: 'study',
    },
    {
      start: '2015',
      end: '2017',
      title: '+2 in Science',
      org: 'National Integrated College',
      place: 'Dillibazar',
      note: 'First division',
      kind: 'study',
    },
    {
      start: '2002',
      end: '2015',
      title: 'SLC',
      org: 'Bhotebahal Deep High School',
      place: 'Bhotebahal',
      note: 'Distinction',
      kind: 'study',
    },
  ],
  skills: [
    { group: 'Front end', items: ['Vue.js', 'JavaScript', 'HTML5', 'CSS3'] },
    { group: 'Back end', items: ['Laravel', 'PHP'] },
    { group: 'Tooling', items: ['Docker', 'Git'] },
    { group: 'Scraping', items: ['Puppeteer', 'Cheerio'] },
  ],
}
