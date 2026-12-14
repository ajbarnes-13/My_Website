import { drMeowMeow } from './projects';

/**
 * Resume content, rendered by ResumePage. PortfolioPage also lists the projects that have no case
 * study. Keep in sync with the public PDF resume.
 */
export const resume = {
  summary:
    'Software Engineer with a foundation in full-stack React.js development, RESTful APIs, and relational database design. Experienced in building maintainable web apps and backend microservices using JavaScript, React, Node.js, Python, FastAPI, and SQL. Over five years of experience with business operations in data validation and cross-functional collaboration.',

  education: [
    {
      school: 'Oregon State University',
      degree: 'Bachelor of Science in Computer Science with a minor in environmental science',
      date: 'December 2026',
    },
    {
      school: 'University of Kansas',
      degree: 'Bachelor of General Studies in Anthropology with a minor in creative writing',
      date: 'May 2018',
    },
  ],

  skills: [
    {
      label: 'Languages, Frameworks & Libraries',
      items: [
        'JavaScript (ES6+)',
        'SQL',
        'HTML5',
        'CSS3',
        'React',
        'Node.js',
        'Express.js',
        'Python',
      ],
    },
    {
      label: 'Databases & Cloud',
      items: ['MySQL', 'MongoDB', 'Vercel', 'Railway', 'Google Cloud'],
    },
    {
      label: 'Tools & Methodologies',
      items: [
        'Agile/Scrum',
        'Software Development Life Cycle',
        'System Design',
        'CI/CD Principles',
        'Technical Documentation',
        'Git',
        'GitHub',
      ],
    },
  ],

  projects: [
    {
      kind: 'K-8 Citizen Science Web Platform',
      name: 'Citizen Science for Kids',
      stack: ['React.js', 'JavaScript', 'CSS'],
      date: 'In Development (Expected 2027)',
      bullets: [
        'Lead frontend development for the teacher-facing React.js admin website on a three-person team alongside mobile and backend developers.',
        'Collaborated with the backend developer to define and integrate RESTful API query endpoints, allowing teachers to filter and review student field data by classroom and project.',
        'Participated in collaborative GitHub workflows, including pull requests and code reviews.',
      ],
    },
    {
      kind: 'Asynchronous Backend Microservice',
      name: 'API-Gateway-BFF Microservice',
      stack: ['Python', 'FastAPI'],
      date: 'September 2026',
      bullets: [
        'Built and deployed an asynchronous Python API gateway and Backend-for-Frontend (BFF) microservice using FastAPI to route and aggregate backend service requests.',
      ],
    },
    {
      kind: 'Full-Stack Web Application',
      name: drMeowMeow.name,
      url: drMeowMeow.liveUrl,
      stack: ['JavaScript', 'React', 'HTML', 'CSS', 'Node.js', 'Express', 'MySQL'],
      date: 'August 2026 – Present',
      bullets: [
        'Architected and deployed a self-guided, interest-based full-stack web application featuring user authentication, state management, and responsive UI components.',
        'Designed modular RESTful API endpoints and database schemas using SQL to manage asynchronous client-server requests efficiently.',
        'Authored developer and engineer documentation, including database schema, ERD, wireframe, sitemap, complete API endpoint references, environment setup guides, and deployment instructions.',
      ],
    },
  ],

  experience: [
    {
      company: 'Arthur J. Gallagher & Co. (AJG)',
      title: 'Central Processing Assistant III',
      date: 'June 2021 – August 2024',
      bullets: [
        'Managed policy processing, endorsements, reinstatements, and cancellations.',
        'Collaborated with underwriters and external partners to resolve operational discrepancies and streamline workflow pipelines.',
        'Maintained data accuracy and confidentiality across high-volume records, ensuring documentation adherence to regulatory standards.',
      ],
    },
    {
      company: 'Atlas General Insurance Services',
      note: 'acquired by AJG in 2021',
      title: 'Central Processing Assistant I',
      date: 'November 2018 – June 2021',
      bullets: [
        'Handled policy issuance, endorsements, and loss-run requests with strict attention to data integrity and confidentiality.',
        'Communicated with client representatives and underwriters to identify missing requirements and resolve initial documentation errors.',
        'Audited high-volume data records for discrepancies prior to final underwriting approval.',
      ],
    },
  ],
};
