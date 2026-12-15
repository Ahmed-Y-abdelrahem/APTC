import {ProfileBand} from '../../Showcase'
import {seo} from '../../catalog'
import Link from 'next/link'
export const metadata=seo('/about','About APTC | Saudi Engineering Company','Discover the history of APTC since 2004 and how our engineering teams support power, oil and gas, infrastructure and industrial projects.')
export default function About(){return <><section className="wrap space"><p className="eyebrow">About APTC</p><h1 className="headline">Engineering in Saudi Arabia since 2004</h1>
<p className="lead">Our electrical, mechanical and controls teams work together on power plants, industrial facilities, utilities and infrastructure. We take projects from design and procurement through installation, commissioning and long-term maintenance.</p>
<h2 className="headline mt-16">Our milestones</h2>
<ol className="industries">{['2004 · Founded','2016 · Electrical systems','2018 · Oil & gas','2020 · Automation','2022 · Expansion','2025 · EPC'].map(x=><li key={x}>{x}</li>)}</ol>
<h2 className="headline mt-16">Quality and safety</h2><p className="lead">Our teams assess site risks, follow quality control procedures and verify equipment performance through factory and site acceptance testing.</p>
<Link className="download" href="/services">Explore our capabilities →</Link></section><ProfileBand/></>}
