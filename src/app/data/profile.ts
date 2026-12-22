// Single source of truth for all portfolio content — edit this file to update the site.

export interface Job {
  role: string;
  company: string;
  start: string;
  end: string;
  location?: string;
  highlights: string[];
  tags: string[];
}

export interface Skill {
  name: string;
  level: number;
}

export interface SkillGroup {
  title: string;
  icon: string;
  skills: Skill[];
}

export interface Badge {
  icon: string;
  title: string;
  description?: string;
}

export const CAREER_START = new Date(2019, 11, 1);

export const PROFILE = {
  name: 'Syed Arfath Ahmed',
  initials: 'SA',
  headline: 'Senior Software Engineer',
  company: 'Planon',
  previousCompany: 'Cognizant',
  location: 'Hyderabad, Telangana, India',
  shortLocation: 'Hyderabad, IN',
  email: 'arfathahmed19@gmail.com',
  linkedin: 'https://www.linkedin.com/in/syed-arfath-ahmed-8635a8162/',
  github: '',
  resume: 'resume.pdf',
  typedRoles: ['Angular apps.', 'data-rich UIs.', 'MEAN stack solutions.', 'high-performing teams.'],
};

export const EXPERIENCE: Job[] = [
  {
    role: 'Senior Software Engineer',
    company: 'Planon',
    start: 'Aug 2022',
    end: 'Present',
    location: 'Hyderabad, Telangana, India',
    highlights: [
      'Building enterprise real-estate & facility management web applications.',
      'Developing rich data-grid experiences using Angular and AG Grid.',
    ],
    tags: ['Angular', 'TypeScript', 'AG Grid', 'RxJS'],
  },
  {
    role: 'Associate',
    company: 'Cognizant',
    start: 'Dec 2019',
    end: 'Aug 2022',
    highlights: [
      'Delivered client web applications in the IT services domain.',
      'Recognised for Delivery Excellence and Stakeholder Satisfaction.',
    ],
    tags: ['MEAN Stack', 'JavaScript', 'Bootstrap'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: '</>',
    skills: [
      { name: 'Angular', level: 92 },
      { name: 'TypeScript / JavaScript', level: 88 },
      { name: 'AG Grid', level: 90 },
      { name: 'Bootstrap / HTML / CSS', level: 85 },
    ],
  },
  {
    title: 'Backend (MEAN)',
    icon: '⚙',
    skills: [
      { name: 'Node.js', level: 78 },
      { name: 'Express.js', level: 75 },
      { name: 'MongoDB', level: 72 },
      { name: 'REST APIs', level: 82 },
    ],
  },
  {
    title: 'Professional',
    icon: '★',
    skills: [
      { name: 'Leadership', level: 85 },
      { name: 'Management', level: 80 },
      { name: 'MS PowerPoint', level: 88 },
      { name: 'MS Word', level: 90 },
    ],
  },
];

export const AWARDS: Badge[] = [
  { icon: '🏆', title: 'Doing the right thing, the right way', description: 'Recognised for integrity & quality' },
  { icon: '🚀', title: 'Delivery Excellence', description: 'Outstanding on-time project delivery' },
  { icon: '🤝', title: 'Stakeholder Satisfaction', description: 'Exceeding client expectations' },
];

export const CERTIFICATIONS: Badge[] = [
  { icon: '📜', title: 'Software Development Trainee' },
  { icon: '📊', title: 'Data Processing Specialist' },
  { icon: '💻', title: 'Software Engineer – IT Services' },
];

export const EDUCATION = {
  school: 'Muffakham Jah College of Engineering and Technology',
  degree: 'Bachelor of Engineering, Computer Science',
  years: '2015 – 2019',
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export function yearsOfExperience(now = new Date()): number {
  const months =
    (now.getFullYear() - CAREER_START.getFullYear()) * 12 + now.getMonth() - CAREER_START.getMonth();
  return Math.max(0, Math.floor(months / 12));
}
