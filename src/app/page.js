import { Hero,Catalog,ProfileBand } from './Showcase'
import {seo} from './catalog'
export const metadata=seo('/','APTC | Engineering, Testing & Commissioning in Saudi Arabia','Explore APTC electrical, mechanical and automation services in Saudi Arabia, from system design to testing, commissioning and maintenance.')
export default function Home(){return <><Hero/><div id="home"><Catalog/></div><ProfileBand/></>}

