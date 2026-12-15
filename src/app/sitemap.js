import {base} from './catalog'
export default function sitemap(){return ['/','/about','/services','/profile','/contact','/careers'].map(path=>({url:base+path}))}
