import smartFridgeImg from '../assets/projects/smart-fridge.svg';

/**
 * Central Portfolio Data Configuration
 * ---------------------------------------------------------------------------
 * Edit this file to update personal info, add projects, certificates,
 * roles, achievements, skills, or configure your resume & social links.
 * No fabricated achievements, stats, or credentials are included.
 */

export const personalInfo = {
  name: 'Monish',
  logoText: 'MONISH.',
  title: 'Full Stack Developer',
  animatedRoles: [
    'Full Stack Developer',
    'Computer Science Student',
    'Creative Problem Solver',
    'Technology Enthusiast',
  ],
  heroBadge: 'HELLO WORLD! WELCOME TO MY PORTFOLIO',
  heroSubtitle:
    'A passionate Computer Science Engineering student exploring the world of technology, programming, and innovative digital experiences.',
  aboutDescription:
    "I'm Monish, a first-year Computer Science Engineering student at Amal Jyothi College of Engineering, Kerala. I'm passionate about programming, technology, and building innovative solutions. Currently exploring C and Python while developing my skills in software and full-stack development. I enjoy learning new technologies, experimenting with ideas, and turning concepts into practical projects.",
  branch: 'Computer Science Engineering',
  college: 'Amal Jyothi College of Engineering',
  academicYear: 'First Year',
  location: 'Kerala, India',
  experienceLevel: 'Beginner / Fresher',
  email: 'monish.c1122@gmail.com',
  githubUsername: 'Monish',
  githubUrl: 'https://github.com/Monish',
  linkedinDisplayName: 'MONISH',
  // Set your exact LinkedIn profile URL when ready (null keeps it as an editable placeholder)
  linkedinUrl: null,
  // Replace with your photograph path (e.g. '/images/monish.jpg' or an imported asset)
  profileImage: null,
  // Place your PDF at public/resume/monish-resume.pdf to enable direct download
  resumePath: '/resume/monish-resume.pdf',
};

export const navigationLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'roles', label: 'Roles' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const aboutHighlights = [
  {
    title: 'My Journey',
    description:
      'Started my undergraduate journey in Computer Science Engineering at Amal Jyothi College of Engineering, building a strong foundation in computational thinking.',
  },
  {
    title: "What I'm Learning",
    description:
      'Focusing on core programming fundamentals in C and Python, problem-solving logic, and modern web architecture.',
  },
  {
    title: 'Areas of Interest',
    description:
      'Full-stack software development, interactive web interfaces, smart hardware-software concepts, and clean system design.',
  },
  {
    title: 'Future Goals',
    description:
      'Grow into a versatile full-stack engineer capable of shipping impactful, human-centered digital products.',
  },
];

export const educationData = [
  {
    id: 'ajce-btech',
    institution: 'Amal Jyothi College of Engineering',
    degree: 'B.Tech in Computer Science Engineering',
    year: 'First Year',
    location: 'Kerala, India',
    period: 'Start Year – Expected Graduation (Editable)',
    grade: 'Academic Score / CGPA (Editable Placeholder)',
    highlights: [
      'Core focus on Computer Science fundamentals and structured programming.',
      'Exploring C, Python, and collaborative project-based learning.',
    ],
  },
];

export const experienceJourney = {
  heading: 'Every Expert Was Once A Beginner.',
  description:
    'Currently focused on learning programming fundamentals, exploring software development, and building practical projects.',
  pillars: [
    {
      title: 'Current Learning Journey',
      detail:
        'Strengthening algorithmic thinking and syntax fluency in C and Python through coursework and hands-on practice.',
      status: 'Active Focus',
    },
    {
      title: 'Technical Exploration',
      detail:
        'Experimenting with full-stack web concepts, modern UI engineering, and practical hardware-adjacent ideas like Smart Fridge.',
      status: 'Exploring',
    },
    {
      title: 'Personal Development',
      detail:
        'Cultivating consistency, clean code habits, version control workflows, and technical communication.',
      status: 'Ongoing',
    },
    {
      title: 'Future Opportunities',
      detail:
        'Open to internships, open-source contributions, hackathons, and collaborative student engineering teams as skills mature.',
      status: 'Open to Growth',
    },
  ],
};

// Editable placeholders — add your actual clubs, leadership, or volunteering here
export const rolesData = [
  {
    id: 'role-clubs',
    category: 'Technical Clubs',
    title: 'Club Membership Slot',
    organization: 'Campus Tech Community (Editable)',
    period: 'Timeline Placeholder',
    description:
      'Ready to document active participation in coding clubs, developer student communities, or engineering societies.',
    isPlaceholder: true,
  },
  {
    id: 'role-leadership',
    category: 'Leadership & Volunteering',
    title: 'Leadership / Volunteer Role',
    organization: 'College Initiative (Editable)',
    period: 'Timeline Placeholder',
    description:
      'Space reserved for student coordination, peer mentoring, or campus volunteering responsibilities.',
    isPlaceholder: true,
  },
  {
    id: 'role-events',
    category: 'Campus & Event Participation',
    title: 'Event & Team Responsibilities',
    organization: 'Workshops & Tech Fests (Editable)',
    period: 'Timeline Placeholder',
    description:
      'Add team contributions, event organization, or collaborative campus activities as you take them on.',
    isPlaceholder: true,
  },
];

// Only confirmed languages (C, Python) are listed as active skills; others are clearly marked as placeholders
export const skillCategories = [
  {
    id: 'languages',
    label: 'Programming Languages',
    items: [
      { name: 'C', tag: 'Core Language', isPlaceholder: false },
      { name: 'Python', tag: 'Core Language', isPlaceholder: false },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend Development',
    items: [
      { name: 'HTML / CSS / JS', tag: 'Upcoming Stack Slot', isPlaceholder: true },
      { name: 'React.js', tag: 'Upcoming Stack Slot', isPlaceholder: true },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    items: [
      { name: 'Server-Side Runtime', tag: 'Future Technology Slot', isPlaceholder: true },
      { name: 'REST / APIs', tag: 'Future Technology Slot', isPlaceholder: true },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    items: [
      { name: 'SQL / Relational DB', tag: 'Future Technology Slot', isPlaceholder: true },
      { name: 'NoSQL Storage', tag: 'Future Technology Slot', isPlaceholder: true },
    ],
  },
  {
    id: 'frameworks',
    label: 'Frameworks',
    items: [
      { name: 'Full-Stack Framework', tag: 'Future Technology Slot', isPlaceholder: true },
    ],
  },
  {
    id: 'tools',
    label: 'Developer Tools',
    items: [
      { name: 'Git & GitHub', tag: 'Workflow Slot', isPlaceholder: true },
      { name: 'VS Code / Terminal', tag: 'Environment Slot', isPlaceholder: true },
    ],
  },
  {
    id: 'exploring',
    label: 'Currently Exploring',
    items: [
      { name: 'Full Stack Architecture', tag: 'Learning Track', isPlaceholder: false },
      { name: 'Smart System Concepts', tag: 'Project Track', isPlaceholder: false },
    ],
  },
];

export const projectsData = [
  {
    id: 'smart-fridge',
    title: 'Smart Fridge',
    category: 'Featured Concept & Build',
    description:
      'A smart fridge project exploring technology-driven solutions for smarter food storage and management.',
    image: smartFridgeImg,
    imageAlt: 'Smart Fridge futuristic concept illustration',
    techStack: ['C / Python (Foundational)', 'Smart Management Concept'],
    githubUrl: null, // Replace with actual repository URL when published
    liveDemoUrl: null, // Replace with actual demo URL when deployed
    featured: true,
    details: {
      overview:
        'Smart Fridge is my featured exploration into applying programming and technology-driven thinking toward smarter food storage and management.',
      status: 'Concept & Ongoing Exploration',
    },
  },
];

export const achievementCategories = [
  'All',
  'Academic Achievements',
  'Technical Competitions',
  'Hackathons',
  'Workshops',
  'Personal Milestones',
];

// Empty by default — no fabricated awards. Add items here as you earn them.
export const achievementsData = [];

// Editable certificate placeholders
export const certificatesData = [
  {
    id: 'cert-placeholder-1',
    title: 'Certificate Title (Editable)',
    organization: 'Issuing Organization',
    issueDate: 'Issue Date',
    credentialId: 'Credential ID',
    verificationUrl: null,
    image: null,
    isPlaceholder: true,
  },
  {
    id: 'cert-placeholder-2',
    title: 'Technical Workshop Certificate (Editable)',
    organization: 'Issuing Organization',
    issueDate: 'Issue Date',
    credentialId: 'Credential ID',
    verificationUrl: null,
    image: null,
    isPlaceholder: true,
  },
  {
    id: 'cert-placeholder-3',
    title: 'Programming Course Certificate (Editable)',
    organization: 'Issuing Organization',
    issueDate: 'Issue Date',
    credentialId: 'Credential ID',
    verificationUrl: null,
    image: null,
    isPlaceholder: true,
  },
];

export const contactConfig = {
  heading: "Let's Build Something Amazing.",
  subheading:
    'Have an idea, collaboration opportunity, or just want to say hello? Reach out directly via email or use the form below.',
  // Configure a real endpoint (e.g. Formspree, Web3Forms, or custom API) to enable live submissions
  formEndpoint: null,
};
