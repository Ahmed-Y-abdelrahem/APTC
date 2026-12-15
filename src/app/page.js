import {SectionBar} from './Motion'
import Hero from './Hero'
import {Catalog,ProfileBand,Industries,Process} from './Showcase'
import {Figures,Story,Assurance,Clients,ContactBand} from './Company'
import {seo} from './catalog'
export const metadata=seo('/','APTC | Engineering, Testing & Commissioning in Saudi Arabia','Explore APTC electrical, mechanical and automation services in Saudi Arabia, from system design to testing, commissioning and maintenance.')
export default function Home(){
 return <><Hero/><Figures/><SectionBar/><Story/><Catalog/><Industries/><Process/><Assurance/><Clients/><ProfileBand/><ContactBand/></>
}
