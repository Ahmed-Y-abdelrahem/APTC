'use client'
import {useEffect,useRef,useState} from 'react'
import {usePathname} from 'next/navigation'
import {ArrowUp} from 'lucide-react'

const links=[['overview','Overview'],['services','Services'],['industries','Industries'],['process','Our process'],['quality','Quality'],['clients','Clients'],['credentials','Profile']]

export function SectionBar(){
 const [active,setActive]=useState('overview')
 const bar=useRef(null)
 useEffect(()=>{
  const targets=links.map(([id])=>document.getElementById(id))
  function update(){
   const current=targets.filter(t=>t&&t.getBoundingClientRect().top<=170).pop()
   setActive(current?.id||'overview')
  }
  update()
  window.addEventListener('scroll',update,{passive:true})
  return ()=>window.removeEventListener('scroll',update)
 },[])
 useEffect(()=>{
  const el=bar.current
  const item=el.querySelector('[aria-current]')
  if(item)el.scrollTo({left:item.offsetLeft-(el.clientWidth-item.offsetWidth)/2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 },[active])
 return <div className="sectionBar" role="navigation" aria-label="Page sections"><div className="wrap" ref={bar}>{links.map(([id,label])=><a key={id} href={'#'+id} aria-current={active===id?'location':undefined}>{label}</a>)}</div></div>
}

export default function Motion(){
 const path=usePathname()
 const progress=useRef(null)
 const [show,setShow]=useState(false)
 useEffect(()=>{
  function track(){
   const range=document.documentElement.scrollHeight-innerHeight
   progress.current.style.transform='scaleX('+Math.min(1,scrollY/Math.max(range,1))+')'
   setShow(scrollY>650)
  }
  track()
  window.addEventListener('scroll',track,{passive:true})
  window.addEventListener('resize',track)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const observer=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting} of entries){
    if(!isIntersecting)continue
    observer.unobserve(target)
    if(reduced.matches||!target.animate||target.getBoundingClientRect().top<120)continue
    const stagger=[...target.parentElement.children].indexOf(target)%3
    target.animate([{opacity:.35,translate:'0 20px'},{opacity:1,translate:'0 0'}],
     {duration:540,delay:stagger*65,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'})
   }
  },{rootMargin:'0px 0px -4% 0px'})
  const watch=()=>document.querySelectorAll('.metrics>div,.split>div,.sectionHeading,.workGrid article,.process li,.clients .logos,.executive,.formGrid>*,.channel,.credentials,.moment,.years,.contactBand .wrap').forEach(el=>observer.observe(el))
  const frame=requestAnimationFrame(watch)
  return ()=>{
   cancelAnimationFrame(frame)
   observer.disconnect()
   window.removeEventListener('scroll',track)
   window.removeEventListener('resize',track)
  }
 },[path])
 return <><div className="readProgress" ref={progress}/>{show&&<button type="button" aria-label="Back to top" className="topButton" onClick={()=>{window.scrollTo({top:0});document.getElementById('content').focus({preventScroll:true})}}><ArrowUp size={21}/></button>}</>
}
