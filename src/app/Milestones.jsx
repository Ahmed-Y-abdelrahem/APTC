'use client'
import {useState} from 'react'
import Image from 'next/image'
import {ArrowLeft,ArrowRight} from 'lucide-react'

const history=[
 ['2004','Company founded','APTC began its journey in Saudi Arabia. Today, our teams support projects from early design decisions through to plant operation.','Buildings'],
 ['2016','Electrical systems','Electrical engineering became a core discipline, covering distribution systems, transformers, protection and switchgear.','power'],
 ['2018','Oil & gas','Our work expanded into oil and gas facilities, with electrical, mechanical and instrumentation teams supporting pipelines and pumping stations.','OilandGas'],
 ['2020','Industrial automation','Automation brought control systems, industrial networks and plant instrumentation into our engineering work.','industrial-automation'],
 ['2022','Expansion','Our capabilities grew across industrial facilities, utilities and infrastructure, connecting project delivery with field support.','Infrastructure'],
 ['2025','EPC delivery','Engineering, procurement and construction came together in an integrated service, from planning and sourcing to commissioning and handover.','home-aptc']
]
export default function Milestones(){
 const [current,select]=useState(0)
 const [year,title,detail,photo]=history[current]
 return <section className="light" id="journey"><div className="wrap space">
 <div className="directoryHead"><div><p className="eyebrow">Our history</p><h2 className="headline">Two decades of growth</h2></div>
 <div className="stepper"><button aria-label="Previous milestone" onClick={()=>select((current+history.length-1)%history.length)}><ArrowLeft size={19}/></button>
 <button aria-label="Next milestone" onClick={()=>select((current+1)%history.length)}><ArrowRight size={19}/></button></div></div>
 <div className="years" role="group" aria-label="Company milestones">{history.map(([date,name],i)=><button key={date} aria-label={date+' '+name} aria-pressed={i===current} onClick={()=>select(i)}>{date}</button>)}</div>
 <div className="moment" aria-live="polite"><div className="frame"><Image src={'/brand/'+photo+'.webp'} key={photo} alt="" fill/></div>
 <div key={year}><b>{year}</b><h3>{title}</h3><p>{detail}</p></div></div>
 </div></section>
}
