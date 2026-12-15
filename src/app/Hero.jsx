'use client'
import Image from 'next/image'
import Link from 'next/link'
import {useState,useRef} from 'react'
import {ArrowLeft, ArrowRight, ArrowUpRight, Download,ChevronDown} from 'lucide-react'

const slides=[
 ['home-aptc','Engineering','Precision.','Commissioning Success.','Engineering, procurement, construction and commissioning for power, oil & gas and industrial projects across Saudi Arabia.','Explore services','/services'],
 ['power','Power systems','in focus.','From design to energization.','Our engineers study protection schemes, test transformers and verify switchgear before a substation enters service.','Power solutions','/services#power'],
 ['OilandGas','Industrial','operations.','Support throughout plant life.','From new pump stations to planned shutdowns, our mechanical, electrical and instrumentation teams work together on site.','Oil & gas services','/services#oil-gas']
]
export default function Hero(){
 const [index,select]=useState(0)
 const start=useRef(null)
 function swipe(e){
  if(!start.current)return
  const {clientX,clientY}=e.changedTouches[0]
  const dx=clientX-start.current.clientX
  const dy=clientY-start.current.clientY
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)select((index+(dx<0?1:2))%3)
  start.current=null
 }
 const [,title,accent,sub,copy,label,url]=slides[index]
 return <section className="mast" onTouchStart={e=>{start.current=e.touches[0]}} onTouchEnd={swipe} aria-label="APTC highlights" aria-roledescription="carousel">
 {slides.map(([photo],i)=><Image key={photo} className={i===index?'currentPhoto':''} src={'/brand/'+photo+'.webp'} alt="" fill priority={i===0} fetchPriority={i===0?'high':'low'} unoptimized/>)}
 <div className="wrap">
 <div className="mastText" aria-live="polite" key={index}>
 <p className="eyebrow">APTC Trading Co. Ltd · Est. 2004</p>
 <h1>{title} <em>{accent}</em><span>{sub}</span></h1>
 <p>{copy}</p>
 <div className="actions"><Link className="action" href={url}>{label}<ArrowUpRight size={19}/></Link>
 <a href="/APTC-Profile-2026.pdf" className="action outlineBtn" download><Download size={18}/>Company profile</a></div>
 </div>
 <a href="#overview" className="discover"><ChevronDown size={18}/>Discover APTC</a><div className="controls"><span>0{index+1}</span><div>{slides.map(([name,t],i)=><button key={name} aria-label={'Show '+t} aria-pressed={i===index} onClick={()=>select(i)}/>)}</div>03
 <button aria-label="Previous slide" onClick={()=>select((index+2)%3)}><ArrowLeft size={21}/></button><button aria-label="Next slide" onClick={()=>select((index+1)%3)}><ArrowRight size={21}/></button></div>
 </div></section>
}
