
import aptc_logo from "./aptc-logo.png";
import my_image from './my-image.png';
import my_img_green from './my_img_green.jpg';
import home_aptc from "./home-aptc.png";
import industrial_automation from "./industrial-automation.png";
import OilandGas from "./OilandGas.png";
import energy from "./Energy.png";
import buildings from "./Buildings.png";
import facilities from "./Facilities.png";
import infrastructure from "./Infrastructure.png";
import telecommunications from "./Telecommunications.png";
import power from "./power.png";
import project from "./Project.png";
import engineering from "./Engineering.png";
import logo_usry_green from './logo_usry_green.png';
import logo_usry_white from './logo_usry_white.png';
import last_web from "./last-web.webp";
import marketing_icon_dark from './goal-dark.png';
import meta from "./meta.png";
import seo from "./seo.jpg";
import digital_marketing from "./digital-marketing.png";
import linkedIn from "./linkedIn-logo.png";
import google from "./google-ads.jpg";
import logo_usry from './logo-Usry.png';
import marketing_icon from './goal.png';
import my_logo from './my-logo.png';
import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import firebase from './firebase.png';
import figma from './figma.png';
import git from './git.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo.png';
import logo_dark from './logo_dark.png';
import mail_icon from './mail_icon.png';
import mail_icon_dark from './mail_icon_dark.png';
import profile_img from './profile-img.png';
import download_icon from './download-icon.png';
import hand_icon from './hand-icon.png';
import header_bg_color from './header-bg-color.png';
import moon_icon from './moon_icon.png';
import sun_icon from './sun_icon.png';
import arrow_icon from './arrow-icon.png';
import arrow_icon_dark from './arrow-icon-dark.png';
import menu_black from './menu-black.png';
import menu_white from './menu-white.png';
import close_black from './close-black.png';
import close_white from './close-white.png';
import web_icon from './web-icon.png';
import mobile_icon from './mobile-icon.png';
import ui_icon from './ui-icon.png';
import graphics_icon from './graphics-icon.png';
import right_arrow from './right-arrow.png';
import send_icon from './send-icon.png';
import right_arrow_bold from './right-arrow-bold.png';
import right_arrow_bold_dark from './right-arrow-bold-dark.png';
import {
  Zap,
  Shield,
  Settings,
  BarChart,
  Award,
  Clock,
  Globe,
  CheckCircle,
  Users,
  Target,
  Building,
  BadgeCheck,
  TrendingUp,
} from 'lucide-react';


export const assets = {
    aptc_logo,
    my_image,
    home_aptc,
    power,
    project,
    engineering,
    OilandGas,
    buildings,
    telecommunications,
    energy,
    facilities,
    infrastructure,
    meta,
    google,
    my_img_green,
    digital_marketing,
    marketing_icon_dark,
    logo_usry_white,
    industrial_automation,
    logo_usry_green,
    marketing_icon,
    logo_usry,
    last_web,
    seo,
    linkedIn,
    my_logo,
    code_icon,
    code_icon_dark,
    edu_icon,
    edu_icon_dark,
    project_icon,
    project_icon_dark,
    vscode,
    firebase,
    figma,
    git,
    mongodb,
    right_arrow_white,
    logo,
    logo_dark,
    mail_icon,
    mail_icon_dark,
    profile_img,
    download_icon,
    hand_icon,
    header_bg_color,
    moon_icon,
    sun_icon,
    arrow_icon,
    arrow_icon_dark,
    menu_black,
    menu_white,
    close_black,
    close_white,
    web_icon,
    mobile_icon,
    ui_icon,
    graphics_icon,
    right_arrow,
    send_icon,
    right_arrow_bold,
    right_arrow_bold_dark
};



/* ================= SERVICES ================= */
export const getServices = (isDarkMode) => ([
  {
    icon: Zap,
    title: 'Testing & Commissioning',
    description: 'Comprehensive testing and commissioning solutions for industrial systems',
    gradient: isDarkMode
      ? 'from-blue-500/20 to-cyan-500/20'
      : 'from-blue-100/50 to-cyan-100/50',
    color: 'text-blue-600 dark:text-blue-400',
    iconBg: 'bg-blue-100/50 dark:bg-blue-500/10',
  },
  {
    icon: Shield,
    title: 'Quality Assurance',
    description: 'Rigorous QA protocols ensuring international standards compliance',
    gradient: isDarkMode
      ? 'from-purple-500/20 to-pink-500/20'
      : 'from-purple-100/50 to-pink-100/50',
    color: 'text-purple-600 dark:text-purple-400',
    iconBg: 'bg-purple-100/50 dark:bg-purple-500/10',
  },
  {
    icon: Settings,
    title: 'Electrical Systems',
    description: 'Advanced electrical system design and maintenance services',
    gradient: isDarkMode
      ? 'from-green-500/20 to-emerald-500/20'
      : 'from-green-100/50 to-emerald-100/50',
    color: 'text-green-600 dark:text-green-400',
    iconBg: 'bg-green-100/50 dark:bg-green-500/10',
  },
  {
    icon: BarChart,
    title: 'Performance Analysis',
    description: 'Detailed system performance analysis and optimization',
    gradient: isDarkMode
      ? 'from-orange-500/20 to-red-500/20'
      : 'from-orange-100/50 to-red-100/50',
    color: 'text-orange-600 dark:text-orange-400',
    iconBg: 'bg-orange-100/50 dark:bg-orange-500/10',
  },
]);

/* ================= STATS ================= */
export const PROJECT_STATS = [
  {
    icon: Building,
    count: '120+',
    category: 'Industrial',
    description: 'Completed Projects',
  },
  {
    icon: Zap,
    count: '45+',
    category: 'Power Plants',
    description: 'MW Commissioned',
  },
  {
    icon: BadgeCheck,
    count: '98%',
    category: 'Satisfaction',
    description: 'Client Satisfaction',
  },
  {
    icon: TrendingUp,
    count: '15+',
    category: 'Years',
    description: 'Industry Experience',
  },
];

/* ================= ADVANTAGES ================= */
export const ADVANTAGES = [
  {
    icon: '⭐',
    title: 'Technical Excellence',
    description: 'Our certified engineers bring decades of combined experience.',
    points: ['Expert Engineers', 'Advanced Equipment', 'Proven Methodologies'],
  },
  {
    icon: '🌍',
    title: 'Regional Expertise',
    description: 'Deep understanding of GCC regulations and standards.',
    points: ['Local Knowledge', 'Cultural Understanding', 'Regional Compliance'],
  },
  {
    icon: '🎯',
    title: 'Quality Focus',
    description: 'Uncompromising commitment to quality and precision.',
    points: ['Quality Assurance', 'Precision Testing', 'Zero Compromise'],
  },
];


