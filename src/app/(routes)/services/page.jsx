import {Catalog,ProfileBand} from '../../Showcase'
import {seo,base,services} from '../../catalog'
export const metadata=seo('/services','Industrial Engineering Services & Products | APTC','Explore power systems, automation, oil and gas, industrial security, mechanical works, testing and maintenance in Saudi Arabia.')
export default function Services(){
 const data={'@context':'https://schema.org','@type':'ItemList',itemListElement:services.map(([id,name,,description],i)=>({'@type':'ListItem',position:i+1,item:{'@type':'Service',name,description,url:base+'/services#'+id,provider:{'@id':base+'/#company'}}}))}
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data)}}/><Catalog full/><ProfileBand/></>
}
