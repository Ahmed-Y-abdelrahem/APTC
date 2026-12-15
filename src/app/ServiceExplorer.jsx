'use client'
import {useState,useEffect} from 'react'
import {ArrowUpRight,ArrowLeft,ArrowRight,Check,ChevronRight} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function ServiceExplorer({items}){
 const [current,setCurrent]=useState(0)
 useEffect(()=>{
  function sync(){
   const n=items.findIndex(item=>item.id===location.hash.slice(1))
   setCurrent(Math.max(0,n))
  }
  sync()
  window.addEventListener('hashchange',sync)
  return ()=>window.removeEventListener('hashchange',sync)
 },[items])
 const active=items[current]
 const count=items.length
 function choose(i){
  const next=(i+count)%count
  setCurrent(next)
  window.history.replaceState(null,'','#'+items[next].id)
 }
 return <section id="services" className="wrap directory">
 {items.map(item=><span className="serviceAnchor" key={item.id} id={item.id}/>)}
 <div className="directoryHead"><div><p className="eyebrow">Our capabilities</p><h2 className="headline">Explore our services</h2></div>
 <div className="stepper"><span>{String(current+1).padStart(2,'0')} / {count}</span>
 <button aria-label="Previous service" onClick={()=>choose(current-1)}><ArrowLeft size={19}/></button>
 <button aria-label="Next service" onClick={()=>choose(current+1)}><ArrowRight size={19}/></button></div></div>
 <div className="directoryGrid">
 <div className="serviceList" role="group" aria-label="Choose a service">
 {items.map(({id,title},i)=><button aria-pressed={current===i} key={id} onClick={()=>choose(i)}><small>{String(i+1).padStart(2,'0')}</small>{title}<ChevronRight size={17}/></button>)}</div>
 <select aria-label="Choose a service" value={current} onChange={e=>choose(Number(e.target.value))}>{items.map(({id,title},i)=><option key={id} value={i}>{title}</option>)}</select>
 <div className="serviceFocus" aria-live="polite">
 {items.map(({id,title,photo,detail,scope})=><article key={id} hidden={active.id!==id}>
 <div className="focusPhoto"><Image src={'/brand/'+photo+'.webp'} fill alt="" /></div>
 <div className="focusText"><h3>{title}</h3><p>{detail}</p>
 <ul>{scope.map(s=><li key={s}><Check size={17}/>{s}</li>)}</ul>
 <Link className="action" href={'/contact?service='+id}>Enquire about this service <ArrowUpRight size={17}/></Link></div>
 </article>)}</div></div></section>
}
