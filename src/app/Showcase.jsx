import Link from 'next/link'
import Image from 'next/image'
import {ArrowUpRight,Download} from 'lucide-react'
import {services,sectors,pdf} from './catalog'
import {Photo} from './Company'

export function ProfileLinks(){
 return <div className="actions"><Link className="action" href="/profile">View profile</Link><a className="action outlineBtn" download href={pdf}><Download size={18}/>Download PDF · 6.5 MB</a></div>
}
export function ProfileBand(){
 return <section id="credentials" className="light"><div className="wrap space split"><div className="profileCover"><Image src="/engineering.webp" width={1774} height={887} alt="APTC corporate profile cover"/></div><div><p className="eyebrow">APTC / 2026</p><h2 className="headline">Company profile</h2><p className="lead">Explore our engineering disciplines, vendor registrations, client directory and testing equipment in the 34-page corporate profile.</p><ProfileLinks/></div></div></section>
}
const photos=['Engineering','power','Buildings','Facilities','industrial-automation','Telecommunications','OilandGas','Energy','home-aptc','Infrastructure']
const scope=[
 ['Load flow and fault studies','Relay coordination','Earthing and lightning protection'],
 ['MV and LV distribution','Motor control and synchronization','UPS and power quality'],
 ['CCTV and video management','Biometric access control','Fire and gas detection'],
 ['Piping and structural fabrication','Pressure testing','Rotating and static equipment'],
 ['PLC and SCADA programming','Industrial communications','Instrument calibration'],
 ['Command and control centers','Fiber, wireless and satellite links','Asset and vehicle tracking'],
 ['Pipelines and tank farms','Hazardous-area equipment','Shutdown and turnaround support'],
 ['Cable and transformer testing','Protection relay verification','Factory and site acceptance'],
 ['Annual maintenance programs','Condition monitoring','Emergency technical support'],
 ['Power and distribution equipment','Industrial drives and servo systems','Sensors and remote I/O']
]
export function Catalog({full=false}){
 const items=full?services:[0,1,7,3,4,6].map(i=>services[i])
 return <section className="wrap space" id="services"><div className="sectionHeading"><div><p className="eyebrow">Our capabilities</p>
 <h2 className="headline">{full?'Services & products':'Engineering services'}</h2></div>
 {!full&&<Link href="/services" className="download">All services & products <ArrowUpRight size={18}/></Link>}</div>
 {full&&<div className="jump">{services.map(([id,t])=><a href={'#'+id} key={id}>{t}</a>)}</div>}
 <div className={'workGrid '+(full?'complete':'')}>{items.map(item=>{
 const [id,title,Icon,detail]=item
 const i=services.indexOf(item)
 return <article key={id} id={full?id:undefined}>
 <div className="servicePhoto"><Photo name={photos[i]} sizes="(max-width:760px) 94vw, 35vw"/><span><Icon size={23}/></span></div>
 <div className="serviceText"><h3>{full?title:<Link href={'/services#'+id}>{title}<ArrowUpRight size={22}/></Link>}</h3>
 <p>{detail}</p>
 {full&&<><ul>{scope[i].map(s=><li key={s}>{s}</li>)}</ul><Link href={'/contact?service='+id} className="download">Enquire about this service <ArrowUpRight size={17}/></Link></>}
 </div></article>})}</div></section>
}
export function Industries(){
 return <section id="industries" className="light"><div className="wrap space split"><div><p className="eyebrow">12 sectors</p><h2 className="headline">Industries we serve</h2>
 <ul className="sectorList">{sectors.map(s=><li key={s}>{s}</li>)}</ul></div><div className="sectorArt"><Photo name="Infrastructure" alt="Road and urban infrastructure"/></div></div></section>
}
export function Process(){
 return <section id="process" className="wrap space"><p className="eyebrow">Project methodology</p><h2 className="headline">From inquiry to maintenance</h2>
 <ol className="process">{[
 ['Inquiry & engineering','Review requirements, confirm site conditions and develop the design.'],
 ['Planning & procurement','Set the work sequence and source materials to the approved specifications.'],
 ['Manufacturing & installation','Inspect fabrication, deliver equipment and coordinate installation on site.'],
 ['Testing & commissioning','Verify individual devices and system operation before start-up.'],
 ['Handover & support','Provide test records and plan ongoing maintenance with the operations team.']
 ].map(([t,s],i)=><li key={t}><b>0{i+1}</b><h3>{t}</h3><p>{s}</p></li>)}</ol></section>
}
export function Equipment(){
 return <section className="wrap space split"><div><p className="eyebrow">Field resources</p><h2 className="headline">Testing equipment</h2><p className="lead">Our technicians use specialized instruments to assess electrical assets during commissioning and maintenance.</p><a className="download" href={pdf+'#page=28'} target="_blank" rel="noopener">View equipment in the profile <ArrowUpRight size={18}/></a></div>
 <div className="gear">{[['Protection relays','OMICRON CMC 156 and Megger FREJA 300 test sets.'],['Transformers','Megger FRAX 101 frequency response analyzer and OMICRON CT Analyzer.'],['Cables','VLF, tan delta and partial discharge test equipment, plus cable fault location systems.'],['Calibration','Temperature calibrators and Emerson 475 field communicators.']].map(([t,s])=><details key={t}><summary>{t}</summary><p>{s}</p></details>)}</div></section>
}
