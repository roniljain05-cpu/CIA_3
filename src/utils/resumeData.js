export const defaultResume = {
  personal: {
    name: 'Roni Jain',
    role: 'AI Product Designer',
    email: 'roni@example.com',
    phone: '+1 555 0182',
    location: 'San Francisco, CA',
    website: 'ronijain.dev',
    linkedin: 'linkedin.com/in/ronijain',
    github: 'github.com/ronijain',
    image: '',
  },
  summary:
    'Creative product builder specializing in AI-powered workflows, polished interfaces, and measurable business outcomes for fast-moving teams.',
  skills: ['Product Strategy', 'React', 'AI Workflows', 'UX Systems', 'Data Visualization', 'Framer Motion'],
  education: [
    {
      school: 'Stanford University',
      degree: 'M.S. Human Computer Interaction',
      period: '2020 - 2022',
      detail: 'Focused on intelligent interfaces and design systems.',
    },
  ],
  experience: [
    {
      company: 'Linear Labs',
      role: 'Senior Product Designer',
      period: '2023 - Present',
      detail: 'Led AI resume intelligence features that improved completion rate by 34% across web onboarding.',
    },
    {
      company: 'Northstar Studio',
      role: 'Frontend Engineer',
      period: '2021 - 2023',
      detail: 'Built reusable React components and motion systems for high-growth SaaS products.',
    },
  ],
  projects: [
    {
      name: 'NovaCV AI',
      link: 'novacv.ai',
      detail: 'Resume optimization engine with live scoring, keyword matching, and PDF export.',
    },
  ],
  certifications: ['Certified Scrum Product Owner', 'Google UX Design Professional'],
  socials: ['X: @ronijain', 'Portfolio: ronijain.dev'],
};

export const emptyItem = {
  education: { school: '', degree: '', period: '', detail: '' },
  experience: { company: '', role: '', period: '', detail: '' },
  projects: { name: '', link: '', detail: '' },
};

export const templates = [
  { id: 'modern', label: 'Modern' },
  { id: 'minimal', label: 'Minimal' },
  { id: 'corporate', label: 'Corporate' },
];
