import Image from 'next/image'
import {ArrowDown,ArrowUpRight} from 'lucide-react'

export default function InnerBanner({image,label,title,children,actions}){
 return <section className="banner innerBanner">
  <Image src={'/brand/'+image+'.webp'} alt="" fill priority/>
  <div className="wrap">
   <p className="eyebrow">{label}</p>
   <h1 className="headline">{title}</h1>
   <p className="introCopy">{children}</p>
   <div className="actions">{actions.map(([text,href],i)=>
    <a key={href} className={i?'subLink':'action'} href={href}>{text}{href.startsWith('#')?<ArrowDown size={17}/>:<ArrowUpRight size={17}/>}</a>)}</div>
  </div>
 </section>
}
