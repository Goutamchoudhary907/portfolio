import ExpressJs from '../components/technologies/ExpressJs';
import JavaScript from '../components/technologies/JavaScript';
import MongoDB from '../components/technologies/MongoDB';
import NodeJs from '../components/technologies/NodeJs';
import PostgreSQL from '../components/technologies/PostgreSQL';
import Prisma from '../components/technologies/Prisma.jsx';
import ReactIcon from '../components/technologies/ReactIcon';
import TailwindCss from '../components/technologies/TailwindCss';
import TypeScript from '../components/technologies/TypeScript';
import SocketIo from '../components/technologies/SocketIo';
import Nextjs from "../components/technologies/NextJs.jsx"
import { SiMysql, SiPython } from 'react-icons/si';
export const projects = [
  {
    title: 'Payment Failure Analysis',
    description: 'SQL and Power BI analysis of 49,180 payment attempts for a fictional e-commerce company, finding ₹21.7 lakh at risk across duplicate charges, unconfirmed and unsettled payments, and tracing each leak to a gateway, bank or process gap.',
    image: '/project/payment-failure-analysis.png',
    technologies: [
      { name: 'MySQL', icon: <SiMysql key="mysql" color="#4479A1" /> },
      { name: 'Power BI' },
      { name: 'DAX' },
      { name: 'Python', icon: <SiPython key="python" color="#3776AB" /> },
    ],
    github: 'https://github.com/Goutamchoudhary907/payment-failure-analysis',
    details: true,
    projectDetailsPageSlug: '/projects/payment-failure-analysis',
    isWorking: true,
  },
  {
    title: 'E-commerce Profitability Analysis',
    description: 'Interactive Power BI dashboard analysing 500 orders across states, categories, payment modes and months, with explicit DAX measures for margin and average order value.',
    image: '/project/ecommerce-profitability.png',
    technologies: [
      { name: 'Power BI' },
      { name: 'DAX' },
      { name: 'Power Query' },
    ],
    github: 'https://github.com/Goutamchoudhary907/powerbi-ecommerce-sales-dashboard',
    details: true,
    projectDetailsPageSlug: '/projects/ecommerce-profitability',
    isWorking: true,
  },
  {
    title: 'Mulaqat',
    description: 'Real-time matching and chat platform with Socket.IO-powered live messaging, weighted compatibility scoring, and MongoDB-backed profiles. Built closely with AI coding assistants as part of a daily production workflow.',
    image: '/project/mulaqat.png',
    link: 'https://mulaqat.fun/',
    technologies: [
      { name: 'JavaScript', icon: <JavaScript key="javascript" /> },
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
      { name: 'Express.js', icon: <ExpressJs key="expressjs" /> },
      { name: 'MongoDB', icon: <MongoDB key="mongodb" /> },
      { name: 'Socket.IO', icon: <SocketIo key="socketio" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
    ],
    github: 'https://github.com/Goutamchoudhary907/Mulaqat',
    live: 'https://mulaqat.fun/',
    details: true,
    projectDetailsPageSlug: '/projects/mulaqat',
    isWorking: true,
  },
  {
    title: 'Rentpy',
    description: 'Full-stack room renting marketplace for students, short-term travelers, and long-term stays, featuring JWT auth, Google Maps integration, location-based search, and Razorpay payments.',
    image: '/project/rentpy.png',
    link: 'https://rentpy.vercel.app/',
    technologies: [
      { name: 'JavaScript', icon: <JavaScript key="javascript" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
      { name: 'Express.js', icon: <ExpressJs key="expressjs" /> },
      { name: 'PostgreSQL', icon: <PostgreSQL key="postgresql" /> },
      { name: 'Prisma', icon: <Prisma key="prisma" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
    ],
    github: 'https://github.com/Goutamchoudhary907/Room-Renting',
    live: 'https://rentpy.vercel.app/',
    details: true,
    projectDetailsPageSlug: '/projects/rentpy',
    isWorking: true,
  },
  {
     title: 'PestiGuide',
    description: 'Full-stack platform helping farmers find crop-specific pesticide information. Features authentication, season-based crop selection, detailed pesticide profiles, and a responsive UI.',
    image: '/project/pestiguide.png',
    link: 'https://pestiguide.vercel.app',
    technologies: [
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
      { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
      { name: 'Express.js', icon: <ExpressJs key="expressjs" /> },
      { name: 'MongoDB', icon: <MongoDB key="mongodb" /> },
    ],
     live: 'https://pestiguide.vercel.app',
    github: 'https://github.com/Goutamchoudhary907/pestiguide',
    details: true,
    projectDetailsPageSlug: '/projects/pestiguide',
    isWorking: true,
  },
];