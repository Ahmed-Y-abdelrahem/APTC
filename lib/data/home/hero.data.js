export const SERVICES = (isDarkMode) => [
  {
    title: 'Industrial Automation',
    description: 'Advanced automation solutions for industrial operations.',
    icon: "Settings",

    // 🔵 Automation → Blue System
    iconBg: isDarkMode ? 'bg-blue-500/10' : 'bg-blue-50',
    iconColor: 'text-blue-500',

    gradient: isDarkMode
      ? 'from-blue-500/15 via-blue-400/5 to-transparent'
      : 'from-blue-500/20 via-blue-400/10 to-transparent',
  },
   {
    title: 'Power Systems',
    description: 'Reliable power generation and distribution systems.',
    icon: "Zap",

    // ⚡ Power → Cyan / Electric
    iconBg: isDarkMode ? 'bg-cyan-500/10' : 'bg-cyan-50',
    iconColor: 'text-cyan-500',

    gradient: isDarkMode
        ? 'from-blue-500/15 via-blue-400/5 to-transparent'
      : 'from-blue-500/20 via-blue-400/10 to-transparent',
  },
  {
    title: 'Engineering Design',
    description: 'Precision-driven engineering design services.',
    icon: 'Lightbulb',
    iconBg: isDarkMode ? 'bg-white/10' : 'bg-indigo-50',
    iconColor: 'text-indigo-500',
    gradient: isDarkMode
       ? 'from-blue-500/15 via-blue-400/5 to-transparent'
      : 'from-blue-500/20 via-blue-400/10 to-transparent',
  },
  {
    title: 'Project Management',
    description: 'End-to-end project planning and execution.',
    icon: 'BarChart',
    iconBg: isDarkMode ? 'bg-white/10' : 'bg-emerald-50',
    iconColor: 'text-emerald-500',
    gradient: isDarkMode
      ? 'from-blue-500/15 via-blue-400/5 to-transparent'
      : 'from-blue-500/20 via-blue-400/10 to-transparent',
  },
];

export const FEATURES = [
  { icon: 'Award', text: 'Certified Engineers', desc: 'Industry-certified professionals' },
  { icon: 'Clock', text: 'On-Time Delivery', desc: 'Guaranteed project timelines' },
  { icon: 'Globe', text: 'GCC Experience', desc: 'Regional expertise' },
  { icon: 'CheckCircle', text: 'International Standards', desc: 'ISO compliance' },
  { icon: 'Users', text: 'Expert Team', desc: 'Skilled professionals' },
  { icon: 'Target', text: 'Precision Focused', desc: 'Attention to detail' }
];

export const PROJECTS = [
  { category: 'Industrial', count: '120+', description: 'Completed Projects', icon: 'Building' },
  { category: 'Power Plants', count: '45+', description: 'MW Commissioned', icon: 'Zap' },
  { category: 'Satisfaction', count: '98%', description: 'Client Satisfaction', icon: 'BadgeCheck' },
  { category: 'Years', count: '15+', description: 'Industry Experience', icon: 'TrendingUp' }
];

export const ADVANTAGES = [
  {
    title: 'Technical Excellence',
    description:
      'Our certified engineers bring decades of combined experience in testing and commissioning.',
    icon: 'Award',
    points: ['Expert Engineers', 'Advanced Equipment', 'Proven Methodologies'],
  },
  {
    title: 'Regional Expertise',
    description:
      'Deep understanding of GCC regulations and industry standards.',
    icon: 'Globe',
    points: ['Local Knowledge', 'Cultural Understanding', 'Regional Compliance'],
  },
  {
    title: 'Quality Focus',
    description:
      'Uncompromising commitment to quality and precision in every project.',
    icon: 'Target',
    points: ['Quality Assurance', 'Precision Testing', 'Zero Compromise'],
  },
];

export const ABOUT_CARDS = [
  {
    title: 'Expertise & Innovation',
    description:
    'Our certified engineers combine deep technical expertise with innovative approaches.',
    icon: 'Award',
    iconBg: 'bg-primary/10 dark:bg-primary/20',
    iconColor: 'text-primary',
  },
  {
    title: 'Quality Commitment',
    description:
    'Uncompromising quality standards aligned with international certifications.',
    icon: 'Lightbulb',
    iconBg: 'bg-accent/10 dark:bg-accent/20',
    iconColor: 'text-accent',
  },
  {
    title: 'Regional Leadership',
    description:
    'Deep understanding of GCC regulations and regional requirements.',
    icon: 'Globe',
    iconBg: 'bg-cyan-100 dark:bg-cyan-500/20',
    iconColor: 'text-cyan-600 dark:text-cyan-400',
  },
];

export const MISSION = {
  title: 'Our Mission',
  description:
    'Deliver unparalleled engineering solutions through innovative testing and commissioning practices.',
  icon: 'Target',
};

export const VISION = {
  title: 'Our Vision',
  description:
    'To become the region’s most trusted partner in engineering excellence.',
  icon: 'Lightbulb',
};