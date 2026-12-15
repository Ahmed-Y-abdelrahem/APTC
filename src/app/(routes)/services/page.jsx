import {Catalog,ProfileBand,Industries,Process,Equipment} from '../../Showcase'
import {Banner,Assurance,ContactBand} from '../../Company'
import {seo,base,services} from '../../catalog'
export const metadata=seo('/services','Industrial Engineering Services & Products | APTC','Explore power systems, automation, oil and gas, industrial security, mechanical works, testing and maintenance in Saudi Arabia.')
export default function Services(){
 const data={'@context':'https://schema.org','@type':'ItemList',itemListElement:services.map(([id,name,,description],i)=>({'@type':'ListItem',position:i+1,item:{'@type':'Service',name,description,url:base+'/services#'+id,provider:{'@id':base+'/#company'}}}))}
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data)}}/><div className="servicesIntro"><Banner photo="OilandGas" label="Our expertise" title="Engineering services & industrial supply">Explore the disciplines, equipment and field support behind our turnkey projects in Saudi Arabia.</Banner></div><Catalog full/><Industries/><Process/><Assurance/><Equipment/><ProfileBand/><ContactBand/></>
}

