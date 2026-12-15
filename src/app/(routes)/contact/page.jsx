import {Phone,Mail,MapPin,ArrowUpRight} from 'lucide-react'
import InnerBanner from '../../InnerBanner'
import RequestForm from '../../RequestForm'
import {services} from '../../catalog'

const channels=[
 [Phone,'Call our team',[['+966 56 026 9377','tel:+966560269377'],['+966 59 742 1581','tel:+966597421581']]],
 [Mail,'Email us',[['business@aptc.sa','mailto:business@aptc.sa'],['info@aptc.sa','mailto:info@aptc.sa']]],
 [MapPin,'Visit our office',[['Open in Google Maps','https://maps.app.goo.gl/zs1JGYPpmiktjPAB7']]]
]
export default function Contact(){
 return <>
 <InnerBanner image="Buildings" label="Contact APTC" title="Talk to our engineering team" actions={[['Send an enquiry','#enquiry'],['Call our team','tel:+966560269377']]}>Tell us where your project is, what you need and when you plan to start.</InnerBanner>
 <section className="wrap space formGrid">
 <div className="reach"><p className="eyebrow">Direct contact</p><h2 className="headline">Get in touch</h2>
 {channels.map(([Icon,title,links])=><div className="channel" key={title}><span><Icon size={22}/></span>
 <div><h3>{title}</h3>{links.map(([text,url])=><a key={url} href={url} target={url.startsWith('https')?'_blank':undefined} rel="noopener">{text}<ArrowUpRight size={16}/></a>)}</div></div>)}</div>
 <RequestForm options={services.map(([id,title])=>[id,title])}/>
 </section></>
}

