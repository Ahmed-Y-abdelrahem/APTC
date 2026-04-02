import {
  ShieldCheck,
  Users,
  Target,
  Award,
} from 'lucide-react';

import { assets } from '../imgs/constants';

export const aboutHero = {
  title: 'About APTC',
  subtitle:
    'Delivering innovative contracting solutions with excellence and reliability.',
  image: assets.home_aptc,
};

export const missionVision = [
  {
    icon: Target,
    title: 'Our Mission',
    text:
      'To deliver high-quality engineering and contracting services that exceed expectations.',
  },
  {
    icon: Award,
    title: 'Our Vision',
    text:
      'To become a leading contracting company recognized for innovation and sustainability.',
  },
];

export const values = [
  {
    icon: ShieldCheck,
    title: 'Integrity',
    text: 'We operate with transparency and trust.',
  },
  {
    icon: Users,
    title: 'Teamwork',
    text: 'Collaboration drives our success.',
  },
];