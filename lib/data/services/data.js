import { assets } from '../imgs/constants.js';
import {
  Settings,
  Zap,
  DraftingCompass,
  BarChart3,
} from 'lucide-react';

export const SERVICES = (isDarkMode) => [
  {
    title: 'Industrial Automation',
    description: 'Advanced automation solutions for industrial operations.',
    icon: Settings,
    image: assets.industrial_automation,
    iconBg: isDarkMode ? 'bg-blue-500/10' : 'bg-blue-50',
    iconColor: 'text-blue-500',
    gradient: 'from-blue-500/40 via-blue-500/10 to-transparent',
  },
  {
    title: 'Power Systems',
    description: 'Reliable power generation and distribution systems.',
    icon: Zap,
    image: assets.power,
    iconBg: isDarkMode ? 'bg-cyan-500/10' : 'bg-cyan-50',
    iconColor: 'text-cyan-500',
    gradient: 'from-cyan-500/40 via-cyan-500/10 to-transparent',
  },
  {
    title: 'Engineering Design',
    description: 'Precision-driven engineering design services.',
    icon: DraftingCompass,
    image: assets.engineering,
    iconBg: isDarkMode ? 'bg-indigo-500/10' : 'bg-indigo-50',
    iconColor: 'text-indigo-500',
    gradient: 'from-indigo-500/40 via-indigo-500/10 to-transparent',
  },
  {
    title: 'Project Management',
    description: 'End-to-end project planning and execution.',
    icon: BarChart3,
    image: assets.project,
    iconBg: isDarkMode ? 'bg-emerald-500/10' : 'bg-emerald-50',
    iconColor: 'text-emerald-500',
    gradient: 'from-emerald-500/40 via-emerald-500/10 to-transparent',
  },
];

export const INDUSTRIES = (isDarkMode) => [
  {
    title: 'Oil & Gas',
    description: 'Advanced solutions for upstream and downstream operations.',
    image: assets.OilandGas,
    gradient: isDarkMode
      ? 'from-orange-500/10 via-red-500/5 to-transparent'
      : 'from-orange-500/20 via-red-500/10 to-transparent',
  },
  {
    title: 'Power & Energy',
    description: 'Reliable energy systems and smart grid technologies.',
    image: assets.energy,
    gradient: isDarkMode
      ? 'from-yellow-500/10 via-orange-500/5 to-transparent'
      : 'from-yellow-500/20 via-orange-500/10 to-transparent',
  },
  {
    title: 'Commercial Buildings',
    description: 'Smart building automation and energy efficiency solutions.',
   image: assets.buildings,
    gradient: isDarkMode
      ? 'from-blue-500/10 via-cyan-500/5 to-transparent'
      : 'from-blue-500/20 via-cyan-500/10 to-transparent',
  },
  {
    title: 'Industrial Facilities',
    description: 'Optimized systems for large-scale industrial operations.',
    image: assets.facilities,
    gradient: isDarkMode
      ? 'from-gray-500/10 via-slate-500/5 to-transparent'
      : 'from-gray-500/20 via-slate-500/10 to-transparent',
  },
  {
    title: 'Infrastructure',
    description: 'Sustainable infrastructure and smart city development.',
    image: assets.infrastructure,
    gradient: isDarkMode
      ? 'from-green-500/10 via-emerald-500/5 to-transparent'
      : 'from-green-500/20 via-emerald-500/10 to-transparent',
  },
  {
    title: 'Telecommunications',
    description: 'Advanced telecom networks and digital connectivity.',
    image: assets.telecommunications,
    gradient: isDarkMode
      ? 'from-purple-500/10 via-indigo-500/5 to-transparent'
      : 'from-purple-500/20 via-indigo-500/10 to-transparent',
  },
];

export const PROCESS = [
  'Assessment & Planning',
  'Design Review',
  'Execution & Installation',
  'Testing & Validation',
  'Handover & Support',
];