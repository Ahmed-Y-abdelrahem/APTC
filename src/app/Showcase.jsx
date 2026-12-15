import Link from 'next/link'
import Image from 'next/image'
import {ArrowUpRight,Download} from 'lucide-react'
import {services,sectors,pdf} from './catalog'

export function ProfileLinks(){
 return <div className="actions"><Link className="action" href="/profile">View profile</Link><a className="action outlineBtn" download href={pdf}><Download size={18}/>Download PDF · 6.5 MB</a></div>
}
export function ProfileBand(){
 return <section className="band"><div className="wrap flex flex-wrap items-center justify-between gap-6"><div><p className="eyebrow">APTC / 2026</p><h2 className="headline">Company profile</h2></div><ProfileLinks/></div></section>
}
export function Hero(){
 return <section className="intro wrap"><div>
 <p className="eyebrow">Saudi Arabia · Since 2004</p>
 <h1>Engineering for <em>power & industry</em></h1>
 <p className="lead">APTC designs, installs, tests and maintains electrical, mechanical and automation systems across Saudi Arabia.</p>
 <div className="actions"><Link className="action" href="/services">Explore services <ArrowUpRight size={18}/></Link><Link className="action outlineBtn" href="/contact">Contact us</Link></div>
 <a className="download" href={pdf} download><Download size={17}/>Company profile 2026 · PDF</a>
 </div><div className="photo"><Image src="/engineering.webp" alt="Power transmission lines and industrial facilities on the APTC profile cover" fill preload sizes="(min-width: 900px) 48vw, 92vw" /></div></section>
}
export function Catalog({full=false}){
 return <section id="services" className="catalog"><div className="wrap">
 <p className="eyebrow">APTC capabilities</p>
 {full?<h1 className="headline">Engineering services & products</h1>:<h2 className="headline">Our services</h2>}
 <div className="tiles">{services.map(([id,title,Icon,detail])=>
 <article key={id} id={full?id:undefined}><Icon aria-hidden="true" size={30} strokeWidth={1.6}/>
 <h3>{full?title:<Link href={'/services#'+id}>{title} ↗</Link>}</h3>
 {full&&<p>{detail}</p>}</article>)}</div>
 {full?<><h2 className="headline mt-16">Industries we serve</h2><ul className="industries">{sectors.map(s=><li key={s}>{s}</li>)}</ul><Link className="action mt-8" href="/contact">Discuss your project <ArrowUpRight size={18}/></Link></>:<Link className="download" href="/services">See all services and industries →</Link>}
 </div></section>
}
