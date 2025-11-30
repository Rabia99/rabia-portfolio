import { ExperienceItem, ProjectItem, SkillCategory } from './types';

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: '1',
    company: 'AIWeddings.io',
    role: 'Q/A and Frontend Developer',
    period: 'Oct 2025 – Present',
    description: [
      'React.js UI architecture',
      'End-to-end QA testing workflow',
      'API integration & bug resolution'
    ]
  },
  {
    id: '2',
    company: 'Cygnisoft',
    role: 'Full Stack App Developer & Growth Engineer',
    period: 'June 2024 – Present',
    description: [
      'Dynamic CRM system using Node.js',
      'React Native mobile app',
      'Lead capture workflows (PHP, Contact Form 7)',
      'Custom WordPress templates with Tailwind',
      'Bubble.io MVP prototyping',
      'Dark/Light mode engineering'
    ]
  },
  {
    id: '3',
    company: 'Lambton College',
    role: 'WIL Student',
    period: 'Jan 2024 – Apr 2024',
    description: [
      'Led cross-functional teams',
      'Built prototypes for real client problems',
      'Stakeholder communication'
    ]
  },
  {
    id: '4',
    company: 'Swap IT Hub',
    role: 'Software Developer',
    period: 'Apr 2021 – Aug 2022',
    description: [
      'Python, PHP, JS development',
      'Led team of 10 to build 15+ apps',
      'MySQL performance optimization'
    ]
  },
  {
    id: '5',
    company: 'RND Experts',
    role: 'Software Developer Intern',
    period: 'Jan 2021 – Apr 2021',
    description: [
      'PHP, JS, CRUD systems',
      'Virtual Exhibition project'
    ]
  },
  {
    id: '6',
    company: 'CACMS',
    role: 'Deep Learning Intern',
    period: 'Jan 2020 – Apr 2020',
    description: [
      'Team lead for customization projects'
    ]
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'p1',
    title: 'Dynamic CRM System',
    tags: ['Node.js', 'MySQL', 'API-First'],
    features: ['Automated lead assignment', 'Segmentation logic', 'Scalable MySQL structure', 'Custom dashboard-ready endpoints'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    category: 'CRM'
  },
  {
    id: 'p2',
    title: 'Cross-Platform Mobile App',
    tags: ['React Native', 'iOS', 'Android'],
    features: ['Smooth navigation', 'Light/Dark Mode', 'REST API sync', 'Authentication flow'],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop',
    category: 'Mobile'
  },
  {
    id: 'p3',
    title: 'AIWeddings React Frontend',
    tags: ['React.js', 'UI/UX', 'Performance'],
    features: ['Component-driven architecture', 'Multi-step forms', 'Responsive grid system', 'QA-tested for full usability'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    category: 'Web'
  },
  {
    id: 'p4',
    title: 'Automated Lead Capture System',
    tags: ['PHP', 'CF7', 'Automation'],
    features: ['User segmentation', 'Automated workflow triggers', 'Data piping to CRM', 'Custom filters & validation'],
    image: 'https://images.unsplash.com/photo-1555421689-d68471e189f2?q=80&w=800&auto=format&fit=crop',
    category: 'CRM'
  },
  {
    id: 'p5',
    title: 'Custom WordPress Tailwind Theme',
    tags: ['WordPress', 'Tailwind', 'PHP'],
    features: ['Zero bloat', 'Tailwind utilities', 'SEO-optimized', '90+ Lighthouse performance score'],
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop',
    category: 'Web'
  },
  {
    id: 'p6',
    title: 'Bubble.io MVP Builder',
    tags: ['Bubble.io', 'No-Code', 'MVP'],
    features: ['User authentication', 'Workflow automation', 'Dashboard UI', 'Database logic'],
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=800&auto=format&fit=crop',
    category: 'Web'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Core Stack',
    skills: ['React.js', 'React Native', 'Node.js', 'PHP', 'Python', 'Java', 'MySQL']
  },
  {
    title: 'Web Frameworks',
    skills: ['WordPress Custom Dev', 'Bubble.io', 'Tailwind CSS', 'Shopify']
  },
  {
    title: 'Systems & Tools',
    skills: ['Git', 'Jira', 'Postman', 'VS Code', 'Dynamic CRM Logic']
  },
  {
    title: 'Marketing Tech',
    skills: ['Lead Capture Strategy', 'User Segmentation', 'SaaS Lifecycle', 'SEO']
  },
  {
    title: 'AI/ML',
    skills: ['Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow']
  }
];