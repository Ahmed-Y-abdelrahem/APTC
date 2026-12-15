import InnerBanner from '../../InnerBanner'
import RequestForm from '../../RequestForm'
import {ArrowUpRight} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const fields=['Civil','Mechanical','Electrical','Architecture','Automation & instrumentation','Testing & commissioning']
export default function Careers(){
 return <>
 <InnerBanner image="Engineering" label="Careers at APTC" title="Join our engineering team" actions={[['Apply with your CV','#application'],['Explore our services','/services']]}>Work alongside engineers, technicians and project managers on industrial projects across Saudi Arabia.</InnerBanner>
 <section className="wrap space formGrid">
 <div className="workLife"><p className="eyebrow">Working at APTC</p><h2 className="headline">From design to site</h2>
 <div className="frame"><Image src="/brand/Project.webp" fill alt="Engineering team discussing a project plan"/></div>
 <p>Our teams review designs, coordinate equipment installation and test systems before handover. In your CV, highlight your discipline, the facilities you have worked on and your role in each project.</p>
 <Link href="/about#journey" className="download">Explore our history <ArrowUpRight size={18}/></Link></div>
 <RequestForm careers options={fields.map(field=>[field,field])}/>
 </section></>
}

