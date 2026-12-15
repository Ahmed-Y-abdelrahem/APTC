import Link from 'next/link'
import Image from 'next/image'
import {ArrowUpRight, ShieldCheck, ClipboardCheck, Headphones, HardHat} from 'lucide-react'

export function Photo({name,alt='',sizes='(max-width: 760px) 95vw, 46vw'}){
 return <Image src={'/brand/'+name+'.webp'} alt={alt} fill sizes={sizes}/>
}
export function Banner({photo,label,title,children}){
 return <section className="banner"><Photo name={photo} sizes="100vw"/><div className="wrap"><p className="eyebrow">{label}</p><h1 className="headline">{title}</h1><p>{children}</p></div></section>
}
export function Figures(){
 return <dl className="metrics wrap">{[['150+','Projects completed'],['80+','Clients served'],['30+','Qualified engineers'],['24/7','Technical support']].map(([n,t])=><div key={t}><dt>{t}</dt><dd>{n}</dd></div>)}</dl>
}
export function Story({about=false}){
 return <section id="overview" className="light"><div className="wrap space split">
 <div className="storyArt"><div><Photo name="Engineering" alt="Engineers reviewing mechanical drawings"/></div><div><Photo name="Project" alt="Project planning meeting"/></div></div>
 <div><p className="eyebrow">Who we are</p><h2 className="headline">One team from design to handover</h2>
 <p className="lead">APTC Trading Co. Ltd brings electrical, mechanical and automation engineers together with procurement and construction teams in Saudi Arabia.</p>
 <p className="lead">Our work starts with a site requirement or a technical drawing. We specify equipment, manage installation and verify performance before handover. After start-up, our mobile service teams support maintenance and plant shutdowns.</p>
 <Link className="download" href={about?'/profile':'/about'}>{about?'View company credentials':'More about APTC'} <ArrowUpRight size={19}/></Link></div></div></section>
}
export function Leadership(){
 return <section className="wrap space"><div className="executive"><div className="portrait"><Photo name="30" alt="Mahmoud Hamdy" sizes="240px"/></div>
 <div><p className="eyebrow">Message from our CEO</p><blockquote>“At APTC, we believe that every successful project begins with trust, technical expertise, and an uncompromising commitment to quality.”</blockquote><strong>Mahmoud Hamdy</strong><p>Chief Executive Officer</p></div></div>
 <div className="split goals"><div><h2>Our mission</h2><p>Deliver engineering, procurement, construction and commissioning safely, with reliable maintenance throughout the life of each facility.</p></div><div><h2>Our vision</h2><p>Build enduring partnerships in power, industry and infrastructure by developing our people and applying new engineering technologies in the field.</p></div></div></section>
}
export function Journey(){
 return <section className="light"><div className="wrap space"><p className="eyebrow">Our journey</p><h2 className="headline">Two decades of growth</h2>
 <ol className="timeline">{[['2004','Company founded'],['2016','Electrical systems'],['2018','Oil & gas'],['2020','Automation'],['2022','Expansion'],['2025','EPC delivery']].map(([year,t])=><li key={year}><b>{year}</b>{t}</li>)}</ol></div></section>
}
const reasons=[
 [HardHat,'Multidisciplinary delivery','Engineers, certified technicians and project managers coordinate procurement, construction and site activities.'],
 [ClipboardCheck,'Quality control','Material inspection, instrument calibration and factory and site acceptance tests give each handover a documented technical record.'],
 [ShieldCheck,'Health, safety & environment','Risk assessments, permits to work, toolbox talks and emergency response planning guide field activities.'],
 [Headphones,'Long-term support','Mobile teams provide condition monitoring, preventive maintenance and round-the-clock technical support.']
]
export function Assurance(){
 return <section id="quality" className="assure"><div className="wrap space split"><div><p className="eyebrow">Why choose APTC</p><h2 className="headline">How we protect project quality</h2>
 <div className="assureArt"><Photo name="Facilities"/></div></div><div>{reasons.map(([Icon,t,p])=><div className="reason" key={t}><Icon size={27}/><div><h3>{t}</h3><p>{p}</p></div></div>)}</div></div></section>
}
const names=['ISCOSA','ABB','Saudi Electricity Company','Aramco','Al Mashariq','Al Razi','Al Bawani','SSEM','Maaden','Delma','Al Rashid','Azmeel','Techsen','Saudi Ministry of Interior','MEC','Wescosa','Kasab','Proger','stc','Mobily','Integrated Dawiyat','Saudi Project Management Solutions','GACA','Petro Rabigh','Advanced Energy Company','SABIC','Schneider Electric','Saline Water Conversion Corporation','National Water Company','Hyundai']
function Logos({ids}){
 return <div className="logos">{ids.map(i=><Image key={i} src={'/brand/'+i+'.webp'} alt={names[i]} width={150} height={70} unoptimized/>)}</div>
}
export function Clients(){
 const featured=[3,25,2,1,26,8,18,19,28,22,23,29]
 return <section id="clients" className="wrap space clients"><p className="eyebrow">Our clients</p><h2 className="headline">Across Saudi industry</h2><Logos ids={featured}/>
 <details><summary>Full client directory</summary><Logos ids={names.map((_,i)=>i).filter(i=>!featured.includes(i))}/></details></section>
}
export function ContactBand(){
 return <section className="contactBand"><div className="wrap"><div><p className="eyebrow">Project enquiries</p><h2 className="headline">Discuss your project with APTC</h2></div><Link className="action" href="/contact">Contact our team <ArrowUpRight size={18}/></Link></div></section>
}
