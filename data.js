// Everything the designs say lives here. Change it once and every design changes.
const ME = {
  name: 'Abhay Narvade',
  role: 'Software Engineer',
  focus: 'Python backend and full stack developer',
  city: 'Pune, Maharashtra',
  open: ['Pune', 'Bangalore', 'Mumbai', 'Remote (India)'],
  line: 'I build production web applications with Python, Django and React.',
  about: 'Software engineer with 4+ years of experience building production web applications with Python, Django, React.js and REST APIs. Now on Showpad’s 14-member Content Hub team, working across Python, PHP and Go services on Docker, Kubernetes and AWS.',
  email: 'abhaynaravday123@gmail.com',
  github: 'https://github.com/AbhayNarvade',
  linkedin: 'https://www.linkedin.com/in/abhay-narvade-587470233/',
  resume: 'resume.pdf', // the résumé file, such as 'resume.pdf'. Empty: a PDF is built from this data when someone downloads it
  jobs: [
    { id: 'prescient', co: 'Prescient Technologies', short: 'Prescient', client: 'Showpad', title: 'Software Engineer', from: '2025-08', to: null, when: 'Aug 2025 – Present',
      gist: 'Showpad Content Hub, a sales enablement product.',
      work: [
        ['Develop and maintain frontend and backend features for Showpad Content Hub in a 14-member engineering team, across Python, PHP and Go services.', ['Python', 'PHP', 'Go']],
        ['Contribute to the Conversion microservice, which turns user-uploaded files into HTML, thumbnails, text blocks, Markdown and other formats.', ['Microservices']],
        ['Resolve 3–5 production escalations a month by debugging issues and shipping fixes.', []],
        ['Optimized a backend API by replacing repeated database queries with one batched approach using SQL JOINs, and removing queries that added latency.', ['SQL', 'Database query optimization']],
        ['Build and maintain REST API integrations, and improve existing ones in a legacy codebase.', ['REST APIs']],
        ['Develop and debug services in a containerized Docker and Kubernetes environment on AWS.', ['Docker', 'Kubernetes', 'AWS']]
      ] },
    { id: 'ergobite', co: 'Ergobite Tech Solutions Pvt. Ltd.', short: 'Ergobite', client: '', title: 'Software Engineer', from: '2025-05', to: '2025-07', when: 'May 2025 – Jul 2025',
      gist: 'A live client website, built and deployed independently.',
      work: [
        ['Independently built and deployed a live client website with a React.js frontend and a customized PHP/Laravel backend.', ['React.js', 'PHP', 'Laravel']],
        ['Modified UnoPim, an open-source Laravel product information management system, to serve as the website’s backend.', ['Laravel', 'PHP']],
        ['Connected the React.js frontend to the backend through REST APIs and resolved technical issues through to delivery.', ['React.js', 'REST APIs']]
      ] },
    { id: 'smc', co: 'Social Media Chanakya Pvt. Ltd.', short: 'Social Media Chanakya', client: '', title: 'Software Engineer', from: '2022-09', to: '2025-04', when: 'Sep 2022 – Apr 2025',
      gist: 'Adhub, a business communication platform, built from scratch by three people.',
      work: [
        ['Core member of the 3-person team that built Adhub from scratch: an in-house business communication and employee monitoring platform used by the company.', ['Django', 'React.js', 'MySQL', 'Python']],
        ['Integrated the WhatsApp API and Facebook lead automation tools into the platform.', ['REST APIs']],
        ['Developed Django backend services and REST APIs for evolving business and client requirements.', ['Django', 'Python', 'REST APIs']],
        ['Optimized the backend to handle high API request volumes and rate limits, improving system availability.', ['Python']],
        ['Developed interactive dashboards and real-time reporting modules.', ['React.js']],
        ['Resolved technical issues and supported both engineering and non-technical teams.', []]
      ] },
    { id: 'exela', co: 'Exela Technologies India Pvt. Ltd.', short: 'Exela', client: '', title: 'Data Entry Operator, Operations', from: '2021-03', to: '2022-08', when: 'Mar 2021 – Aug 2022',
      gist: 'Where it started: careful, confidential, high-volume work.',
      work: [['Processed high-volume data entry with strict accuracy, confidentiality and regulatory compliance.', []]] }
  ],
  // Both projects appear in every design.
  projects: [
    { id: 'adhub', name: 'Adhub', what: 'Business communication and employee monitoring platform', kind: 'Built at Social Media Chanakya',
      why: 'An in-house platform used by the company, built from scratch by a team of three.',
      work: [
        ['Core member of the 3-person team that built it from scratch.', ['Django', 'React.js', 'MySQL', 'Python']],
        ['WhatsApp API and Facebook lead automation tools integrated into the platform.', ['REST APIs']],
        ['A Django backend, a React.js frontend and a MySQL database.', ['Django', 'React.js', 'MySQL']]
      ], stack: ['Django', 'React.js', 'MySQL'] },
    { id: 'proslot', name: 'ProSlot', what: 'Multi-tenant appointment booking platform', kind: 'Personal project',
      why: 'Built to replace the paper appointment registers still common in India.',
      work: [
        ['A multi-tenant SaaS booking system with secure data isolation for each business.', ['Multi-tenant SaaS', 'Django', 'Python']],
        ['Smart scheduling with double-booking prevention.', ['Django', 'Python']],
        ['Celery and Redis for background tasks and automated email workflows.', ['Celery', 'Redis']],
        ['A responsive React.js frontend with Redux state management, real-time analytics and data visualization.', ['React.js', 'Redux']]
      ], stack: ['React.js', 'Redux', 'Django', 'Redis', 'Celery'] }
  ],
  skills: [
    ['Languages', ['Python', 'JavaScript', 'PHP', 'SQL', 'HTML5', 'CSS3']],
    ['Backend', ['Django', 'Django ORM', 'Flask', 'FastAPI', 'Laravel', 'REST APIs']],
    ['Frontend', ['React.js', 'Redux', 'jQuery', 'Tailwind CSS', 'Bootstrap 5', 'Material UI']],
    ['Data', ['MySQL', 'Redis', 'SQLite']],
    ['Cloud and DevOps', ['AWS (EC2, S3, RDS, SQS)', 'Docker', 'Kubernetes', 'GitLab CI', 'Jenkins']],
    ['Architecture', ['Microservices', 'Database query optimization', 'WebSockets', 'Multi-tenant SaaS', 'Celery', 'JWT authentication', 'SOLID principles', 'System design']],
    ['Testing and tools', ['Jest', 'Git', 'Jira', 'Agile/Scrum']],
    ['Familiar with', ['Go', 'PostgreSQL', 'MongoDB', 'Kafka']]
  ],
  edu: { deg: 'Bachelor of Computer Applications (BCA)', at: 'Savitribai Phule Pune University', when: 'Oct 2024', grade: 'CGPA 8.05' },
  certs: ['React.js', 'JavaScript']
};
