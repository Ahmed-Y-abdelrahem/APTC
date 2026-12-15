'use client'
import Image from 'next/image'
import Link from 'next/link'
import {useState,useRef,useEffect} from 'react'
import {ArrowLeft, ArrowRight, ArrowUpRight, Download,ChevronDown,Pause,Play} from 'lucide-react'

const slides=[
 ['home-aptc','Engineering','Precision.','Commissioning Success.','Engineering, procurement, construction and commissioning for power, oil & gas and industrial projects across Saudi Arabia.','Explore services','/services'],
 ['power','Power systems','in focus.','From design to energization.','Our engineers study protection schemes, test transformers and verify switchgear before a substation enters service.','Power solutions','/services#power'],
 ['OilandGas','Industrial','operations.','Support throughout plant life.','From new pump stations to planned shutdowns, our mechanical, electrical and instrumentation teams work together on site.','Oil & gas services','/services#oil-gas']
]
export default function Hero(){
 const [index,setIndex]=useState(0)
 const [paused,setPaused]=useState(false)
 const [hidden,setHidden]=useState(false)
 const [touching,setTouching]=useState(false)
 const [reading,setReading]=useState(false)
 const [cycle,restart]=useState(0)
 const start=useRef(null)
 const section=useRef(null)
 const running=!paused&&!hidden&&!touching&&!reading
 useEffect(()=>{
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const sync=()=>setPaused(motion.matches)
  sync()
  let visible=true
  function update(){setHidden(document.hidden||!visible)}
  const observer=new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting
   update()
  })
  observer.observe(section.current)
  document.addEventListener('visibilitychange',update)
  motion.addEventListener('change',sync)
  return ()=>{
   observer.disconnect()
   document.removeEventListener('visibilitychange',update)
   motion.removeEventListener('change',sync)
  }
 },[])
 useEffect(()=>{
  if(!running)return
  const timer=setTimeout(()=>setIndex(i=>(i+1)%slides.length),5000)
  return ()=>clearTimeout(timer)
 },[index,running,cycle])
 function select(i){
  setIndex((i+slides.length)%slides.length)
  restart(n=>n+1)
 }
 function swipe(e){
  setTouching(false)
  if(!start.current)return
  const point=e.changedTouches[0]
  const dx=point.clientX-start.current.clientX
  const dy=point.clientY-start.current.clientY
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)select(index+(dx<0?1:-1))
  start.current=null
 }
 return <section ref={section} className="mast" aria-label="APTC highlights" aria-roledescription="carousel"
 onTouchStart={e=>{start.current=e.touches.length===1?e.touches[0]:null;setTouching(true)}}
 onTouchCancel={()=>{start.current=null;setTouching(false)}} onTouchEnd={swipe}>
 {slides.map(([photo],i)=><Image key={photo} className={i===index?'currentPhoto':''} src={'/brand/'+photo+'.webp'} alt="" fill loading="eager" fetchPriority={i===0?'high':'low'} unoptimized/>)}
 <div className="wrap">
 <div className="slideStack" aria-live={running?'off':'polite'} onFocus={()=>setReading(true)} onBlur={()=>setReading(false)}>
 {slides.map(([photo,title,accent,sub,copy,label,url],i)=>{
 const Heading=i===index?'h1':'div'
 return <div className="mastText" key={photo} inert={i!==index} aria-hidden={i!==index}>
 <p className="eyebrow">APTC Trading Co. Ltd · Est. 2004</p>
 <Heading className="heroHeading">{title} <em>{accent}</em><span>{sub}</span></Heading>
 <p>{copy}</p>
 <div className="actions"><Link className="action" href={url}>{label}<ArrowUpRight size={19}/></Link>
 <a href="/APTC-Profile-2026.pdf" className="action outlineBtn" download><Download size={18}/>Company profile</a></div>
 </div>})}
 </div>
 <a href="#overview" className="discover"><ChevronDown size={18}/>Discover APTC</a>
 <div className="controls"><span>0{index+1}</span><div>{slides.map(([name,t],i)=><button key={name} aria-label={'Show '+t} aria-pressed={i===index} onClick={()=>select(i)}>{i===index&&<b key={cycle+'-'+running} className={running?'counting':''}/>}</button>)}</div>03
 <button aria-label="Previous slide" onClick={()=>select(index-1)}><ArrowLeft size={21}/></button>
 <button aria-label={paused?'Play slides':'Pause slides'} onClick={()=>setPaused(v=>!v)}>{paused?<Play size={18}/>:<Pause size={18}/>}</button>
 <button aria-label="Next slide" onClick={()=>select(index+1)}><ArrowRight size={21}/></button></div>
 </div></section>
}
