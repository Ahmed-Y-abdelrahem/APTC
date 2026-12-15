import {ProfileBand} from '../../Showcase'
import {Banner,Figures,Leadership,Story,Journey,Assurance,Clients,ContactBand} from '../../Company'
import {seo,pdf} from '../../catalog'
export const metadata=seo('/about','About APTC | Saudi Engineering Company','Discover the history of APTC since 2004 and how our engineering teams support power, oil and gas, infrastructure and industrial projects.')
export default function About(){return <>
<Banner photo="Project" label="About APTC" title="Engineering in Saudi Arabia since 2004">Meet the people and disciplines behind our work in power, oil and gas, infrastructure and industrial facilities.</Banner>
<Figures/><Story about/><Leadership/><Journey/><Assurance/><Clients/>
<div className="wrap mb-16"><p className="eyebrow">Vendor registrations</p><h2 className="headline">Procurement credentials</h2><p className="lead">The 2026 profile lists separate Aramco vendor numbers for security, oil and gas, and power. It also includes supplier records for Saudi Energy, SABIC, SWCC, Marafiq and other organizations.</p><a className="download" href={pdf+'#page=24'} target="_blank" rel="noopener">View vendor numbers · Page 24 ↗</a></div>
<ProfileBand/><ContactBand/></>}
