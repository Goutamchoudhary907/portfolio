import ExpressJs from '../components/technologies/ExpressJs';
import JavaScript from '../components/technologies/JavaScript';
import MongoDB from '../components/technologies/MongoDB';
import NodeJs from '../components/technologies/NodeJs';
import PostgreSQL from '../components/technologies/PostgreSQL';
import ReactIcon from '../components/technologies/ReactIcon.jsx';
import TailwindCss from '../components/technologies/TailwindCss';

export const experiences = [
  {
    isCurrent: true,
    company: 'MoonMVP',
    position: 'Full Stack Developer & Business Analyst',
    location: 'Remote',
    image: '/company/moonmvp.png',
    description: [
       'Analysed client requirement docs to deliver features; documented built scope and add-ons beyond the original doc.',
       'Resolved assigned Linear tickets end to end: development, testing against requirements and deployment.',
       'Built idempotent Stripe webhook handling for GetPalex checkout retries, eliminating duplicate charges.',
       'Automated GetPalex shipping via EasyPost APIs; built AdvocAI legal drafting (Claude/Gemini, 30–40s).'
    ],
    skills: ['Requirements Analysis', 'Scope Documentation', 'Feature Testing', 'Linear (Agile)'],
    startDate: 'Dec 2025',
    endDate: 'Present',
    technologies: [
      { name: 'JavaScript', href: 'https://javascript.com/', icon: <JavaScript /> },
      { name: 'React', href: 'https://react.dev/', icon: <ReactIcon /> },
      { name: 'Node.js', href: 'https://nodejs.org/', icon: <NodeJs /> },
      { name: 'Express', href: 'https://expressjs.com/', icon: <ExpressJs /> },
      { name: 'MongoDB', href: 'https://mongodb.com/', icon: <MongoDB /> },
      { name: 'PostgreSQL', href: 'https://www.postgresql.org/', icon: <PostgreSQL /> },
      { name: 'Tailwind CSS', href: 'https://tailwindcss.com/', icon: <TailwindCss /> },
    ],
    website: 'https://www.moonmvp.com/',
    github: '#',
    x: '#',
  },
];