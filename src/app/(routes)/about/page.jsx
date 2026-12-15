import {ProfileBand} from '../../Showcase'
import {Figures,Leadership,Story,Assurance,Clients,ContactBand} from '../../Company'
import InnerBanner from '../../InnerBanner'
import Milestones from '../../Milestones'
import {seo,pdf} from '../../catalog'
import {FileCheck2,ArrowUpRight} from 'lucide-react'
export const metadata=seo('/about','About APTC | Saudi Engineering Company','Discover the history of APTC since 2004 and how our engineering teams support power, oil and gas, infrastructure and industrial projects.')
export default function About(){return <div className="aboutPage">
 <InnerBanner image="home-aptc" label="About APTC" title="Engineering in Saudi Arabia since 2004" actions={[['Our journey','#journey'],['Our clients','#clients']]}>Meet the teams behind our work in power, oil and gas, infrastructure and industrial facilities.</InnerBanner>
 <Figures/><Story about/><Milestones/><Leadership/><Assurance/><Clients/>
 <section className="wrap credentials"><FileCheck2 size={36}/><div><p className="eyebrow">Vendor registrations</p><h2 className="headline">Procurement credentials</h2>
 <p>The company profile lists Aramco vendor numbers for security, oil and gas, and power, along with supplier records for Saudi Energy, SABIC, SWCC and Marafiq.</p></div>
 <a className="action" href={pdf+'#page=24'} target="_blank" rel="noopener">Vendor numbers <ArrowUpRight size={17}/></a></section>
 <ProfileBand/><ContactBand/></div>}
